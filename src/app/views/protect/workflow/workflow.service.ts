import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { IPaginator, IQueryParam } from "@share/models";
import { IWorkflowLoadState, WorkflowSignalEvent } from "./workflow.model";
import { SignalrService } from "@core/services";
import { IWorkflow } from "../protected.model";

@Injectable()
export class WorkflowService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _data = signal<IPaginator<IWorkflow>>(this._default);
  private readonly _workflow = signal<IWorkflow | undefined>(undefined);
  private readonly _isLoading = signal<IWorkflowLoadState>({});
  private readonly _param = signal<IQueryParam>({});

  private readonly updateLoadState = (event: WorkflowSignalEvent, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedWorkflowsEventFn = (data: IPaginator<IWorkflow>) => {
    this._data.set(data);
    this.updateLoadState(WorkflowSignalEvent.loadWorkflowsEvent, false);
  }

  private readonly _loadedWorkflowEventFn = (workflow: IWorkflow) => {
    this._workflow.set(workflow);
    console.log(workflow);
    this.updateLoadState(WorkflowSignalEvent.loadWorkflowEvent, true);
  }
  
  private readonly _loadWorkflowsEventFn = () => {
    this.updateLoadState(WorkflowSignalEvent.createOrUpdateWorkflowEvent, false);
    this.updateLoadState(WorkflowSignalEvent.removeWorkflowEvent, false);
    this.loadData(this.param());
  }

  private readonly _loadWorkflowEventFn = (id: string) => {
    this.updateLoadState(WorkflowSignalEvent.updateWorkflowStagesEvent, false);
    this.loadWorkflow(id);
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly data = computed(() => this._data());
  readonly workflow = computed(() => this._workflow());
  readonly param = computed(() => this._param());

  constructor() {
    this._signalService.addEventListener(WorkflowSignalEvent.loadedWorkflowsEvent, this._loadedWorkflowsEventFn);
    this._signalService.addEventListener(WorkflowSignalEvent.loadedWorkflowEvent, this._loadedWorkflowEventFn);
    this._signalService.addEventListener(WorkflowSignalEvent.loadWorkflowsEvent, this._loadWorkflowsEventFn);
    this._signalService.addEventListener(WorkflowSignalEvent.loadWorkflowEvent, this._loadWorkflowEventFn);
  }

  loadData(param: IQueryParam): void {
    this.updateLoadState(WorkflowSignalEvent.loadWorkflowsEvent, true);
    this._param.set(param);
    this._signalService.dispatch(WorkflowSignalEvent.loadWorkflowsEvent, param);
  }

  loadWorkflow(id: string): void {
    this.updateLoadState(WorkflowSignalEvent.loadWorkflowEvent, false);
    this._signalService.dispatch(WorkflowSignalEvent.loadWorkflowEvent, id);
  }

  createOrUpdate(item: Partial<IWorkflow>): void {
    this.updateLoadState(WorkflowSignalEvent.createOrUpdateWorkflowEvent, true);
    this._signalService.dispatch(WorkflowSignalEvent.createOrUpdateWorkflowEvent, item);
  }

  updateStages(item: Partial<IWorkflow>): void {
    this.updateLoadState(WorkflowSignalEvent.updateWorkflowStagesEvent, true);
    this._signalService.dispatch(WorkflowSignalEvent.updateWorkflowStagesEvent, item);
  }

  removeWorkflow(itemId: string): void {
    this.updateLoadState(WorkflowSignalEvent.removeWorkflowEvent, true);
    this._signalService.dispatch(WorkflowSignalEvent.removeWorkflowEvent, itemId);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(WorkflowSignalEvent.loadedWorkflowsEvent);
    this._signalService.removeEventListener(WorkflowSignalEvent.loadedWorkflowEvent);
    this._signalService.removeEventListener(WorkflowSignalEvent.loadWorkflowsEvent);
    this._signalService.removeEventListener(WorkflowSignalEvent.loadWorkflowEvent);
  }
}