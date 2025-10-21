import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { IPaginator, IQueryParam } from "@share/models";
import { SignalrService } from "@core/services";
import { IWorkflow, IScheduler } from "../../protected.model";
import { ISchedulerLoadState, SchedulerEvent } from "./schedule.model";
import { WorkflowSignalEvent } from "../../workflow/workflow.model";

@Injectable()
export class SchedulerService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _workflows = signal<IPaginator<IWorkflow>>(this._default);
  private readonly _isLoading = signal<ISchedulerLoadState>({});
  private readonly _param = signal<IQueryParam>({});

  private readonly updateLoadState = (event: keyof ISchedulerLoadState, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedWorkflowsEventFn = (data: IPaginator<IWorkflow>) => {
      this._workflows.set(data);
      this.updateLoadState(WorkflowSignalEvent.loadWorkflowsEvent, false);
    }

  readonly workflows = computed(() => this._workflows());

  constructor() {
    this._signalService.addEventListener(WorkflowSignalEvent.loadedWorkflowsEvent, this._loadedWorkflowsEventFn);
  }

  loadWorkflows(param: IQueryParam): void {
    this.updateLoadState(WorkflowSignalEvent.loadWorkflowsEvent, true);
    this._param.set(param);
    this._signalService.dispatch(WorkflowSignalEvent.loadWorkflowsEvent, param);
  }

  createOrUpdate(item: Partial<IScheduler>): void {
    this.updateLoadState(SchedulerEvent.createOrUpdateScheduleEvent, true);
    this._signalService.dispatch(SchedulerEvent.createOrUpdateScheduleEvent, item);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(WorkflowSignalEvent.loadedWorkflowsEvent);
  }
}