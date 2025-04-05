import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { IPaginator, IQueryParam } from "@share/models";
import { JobEvent, IJobLoadState } from "./jobs.model";
import { SignalrService } from "@core/services";
import { IScheduledJob } from "../protected.model";

@Injectable()
export class JobService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _data = signal<IPaginator<IScheduledJob>>(this._default);
  private readonly _isLoading = signal<IJobLoadState>({});
  private readonly _param = signal<IQueryParam>({});

  private readonly updateLoadState = (event: JobEvent, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedJobsEventFn = (data: IPaginator<IScheduledJob>) => {
    this._data.set(data);
    this.updateLoadState(JobEvent.loadJobsEvent, false);
  }

  private readonly _loadJobsEventFn = () => {
    this.updateLoadState(JobEvent.loadJobsEvent, true);
    this.loadData(this.param());
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly data = computed(() => this._data());
  readonly param = computed(() => this._param());

  constructor() {
    this._signalService.addEventListener(JobEvent.loadedJobsEvent, this._loadedJobsEventFn);
    this._signalService.addEventListener(JobEvent.loadJobsEvent, this._loadJobsEventFn);
  }

  loadData(param: IQueryParam): void {
    this.updateLoadState(JobEvent.loadJobsEvent, true);
    this._param.set(param);
    this._signalService.dispatch(JobEvent.loadJobsEvent, param);
  }

  stopScheduledJob(job: IScheduledJob): void {
    const { id, clientId, profileId } = job;
    this._signalService.dispatch(JobEvent.executeCommandEvent, { jobId: id, clientId: clientId, profileId: profileId, type: 'Stop' });
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(JobEvent.loadedJobsEvent);
    this._signalService.removeEventListener(JobEvent.loadJobsEvent);
  }
}