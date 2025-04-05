export enum WorkflowSignalEvent {
  loadWorkflowsEvent = 'LoadWorkflowsEvent',
  loadedWorkflowsEvent = 'LoadedWorkflowsEvent',
  loadWorkflowEvent = 'LoadWorkflowEvent',
  loadedWorkflowEvent = 'LoadedWorkflowEvent',
  createOrUpdateWorkflowEvent = 'CreateOrUpdateWorkflowEvent',
  updateWorkflowStagesEvent = 'UpdateWorkflowStagesEvent',
  removeWorkflowEvent = 'RemoveWorkflowEvent'
};

export interface IWorkflowLoadState {
  [WorkflowSignalEvent.loadWorkflowsEvent]?: boolean;
  [WorkflowSignalEvent.createOrUpdateWorkflowEvent]?: boolean;
  [WorkflowSignalEvent.removeWorkflowEvent]?: boolean;
  [WorkflowSignalEvent.loadWorkflowEvent]?: boolean;
}