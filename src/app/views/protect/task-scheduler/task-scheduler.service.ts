import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { IPaginator, IQueryParam } from "@share/models";
import { TaskSchedulerEvent, ITaskSchedulerLoadState } from "./task-scheduler.model";
import { SignalrService } from "@core/services";
import { IProfileDetail, TaskScheduler, IWorkflow } from "../protected.model";
import { WorkflowSignalEvent } from "../workflow/workflow.model";

@Injectable()
export class TaskSchedulerService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _data = signal<IPaginator<TaskScheduler>>(this._default);
  private readonly _taskScheduler = signal<TaskScheduler | undefined>(undefined);
  private readonly _workflows = signal<IPaginator<IWorkflow>>(this._default);
  private readonly _profileDetails = signal<IProfileDetail[]>([]);
  private readonly _isLoading = signal<ITaskSchedulerLoadState>({});
  private readonly _param = signal<IQueryParam>({});

  private readonly updateLoadState = (event: keyof ITaskSchedulerLoadState, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedSchedulesEventFn = (data: IPaginator<TaskScheduler>) => {
    console.log('_loadedSchedulesFn', data);
    this._data.set(data);
    this.updateLoadState(TaskSchedulerEvent.loadSchedulesEvent, false);
  }

  private readonly _loadedScheduleEventFn = (data: TaskScheduler) => {
    this._taskScheduler.set(data);
    console.log('data', data);
    this.updateLoadState(TaskSchedulerEvent.loadScheduleEvent, true);
  }

  private readonly _loadedProfilesEventFn = (data: IProfileDetail[]) => {
    this._profileDetails.set(data);
    this.updateLoadState(TaskSchedulerEvent.loadProfilesEvent, false);
  }

  private readonly _loadedWorkflowsEventFn = (data: IPaginator<IWorkflow>) => {
      this._workflows.set(data);
      this.updateLoadState(WorkflowSignalEvent.loadWorkflowsEvent, false);
    }

  private readonly _loadSchedulesEventFn = () => {
    this.updateLoadState(TaskSchedulerEvent.createOrUpdateScheduleEvent, false);
    this.updateLoadState(TaskSchedulerEvent.removeScheduleEvent, false);
    this.loadData(this.param());
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly data = computed(() => this._data());
  readonly taskScheduler = computed(() => this._taskScheduler());
  readonly workflows = computed(() => this._workflows());
  readonly profileDetails = computed(() => this._profileDetails());
  readonly param = computed(() => this._param());

  constructor() {
    this._signalService.addEventListener(TaskSchedulerEvent.loadedSchedulesEvent, this._loadedSchedulesEventFn);
    this._signalService.addEventListener(TaskSchedulerEvent.loadedScheduleEvent, this._loadedScheduleEventFn);
    this._signalService.addEventListener(TaskSchedulerEvent.loadedProfilesEvent, this._loadedProfilesEventFn);
    this._signalService.addEventListener(TaskSchedulerEvent.loadSchedulesEvent, this._loadSchedulesEventFn);
    this._signalService.addEventListener(WorkflowSignalEvent.loadedWorkflowsEvent, this._loadedWorkflowsEventFn);
  }

  loadData(param: IQueryParam): void {
    this.updateLoadState(TaskSchedulerEvent.loadSchedulesEvent, true);
    this._param.set(param);
    this._signalService.dispatch(TaskSchedulerEvent.loadSchedulesEvent, param);
  }

  loadTaskScheduler(id: string): void {
    this.updateLoadState(TaskSchedulerEvent.loadScheduleEvent, false);
    this._signalService.dispatch(TaskSchedulerEvent.loadScheduleEvent, id);
  }

  loadProfileDetails(): void {
    this.updateLoadState(TaskSchedulerEvent.loadProfilesEvent, true);
    this._signalService.dispatch(TaskSchedulerEvent.loadProfilesEvent);
  }

  loadWorkflows(param: IQueryParam): void {
    this.updateLoadState(WorkflowSignalEvent.loadWorkflowsEvent, true);
    this._param.set(param);
    this._signalService.dispatch(WorkflowSignalEvent.loadWorkflowsEvent, param);
  }

  createOrUpdate(item: TaskScheduler): void {
    this.updateLoadState(TaskSchedulerEvent.createOrUpdateScheduleEvent, true);
    this._signalService.dispatch(TaskSchedulerEvent.createOrUpdateScheduleEvent, item);
  }

  remove(itemId: string): void {
    this.updateLoadState(TaskSchedulerEvent.removeScheduleEvent, true);
    this._signalService.dispatch(TaskSchedulerEvent.removeScheduleEvent, itemId);
  }

  executeSchedule(itemId: string, clientIdList: string[]): void {
    console.log('executeSchedule', itemId, clientIdList);
    this._signalService.dispatch(TaskSchedulerEvent.executeTaskEvent, itemId, clientIdList);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(TaskSchedulerEvent.loadedSchedulesEvent);
    this._signalService.removeEventListener(TaskSchedulerEvent.loadedScheduleEvent);
    this._signalService.removeEventListener(TaskSchedulerEvent.loadedProfilesEvent);
    this._signalService.removeEventListener(TaskSchedulerEvent.loadSchedulesEvent);
    this._signalService.removeEventListener(WorkflowSignalEvent.loadedWorkflowsEvent);
  }
}