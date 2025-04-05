import { WorkflowSignalEvent } from "../workflow/workflow.model";

export enum TaskSchedulerEvent {
  loadSchedulesEvent = 'LoadSchedulesEvent',
  loadedSchedulesEvent = 'LoadedSchedulesEvent',
  loadScheduleEvent = 'LoadScheduleEvent',
  loadedScheduleEvent = 'LoadedScheduleEvent',
  loadProfilesEvent = 'LoadProfilesEvent',
  loadedProfilesEvent = 'LoadedProfilesEvent',
  createOrUpdateScheduleEvent = 'CreateOrUpdateScheduleEvent',
  removeScheduleEvent = 'RemoveScheduleEvent',
  executeTaskEvent = 'ExecuteTaskEvent'
};

export interface ITaskSchedulerLoadState {
  [TaskSchedulerEvent.loadSchedulesEvent]?: boolean;
  [TaskSchedulerEvent.loadScheduleEvent]?: boolean;
  [TaskSchedulerEvent.loadProfilesEvent]?: boolean;
  [TaskSchedulerEvent.createOrUpdateScheduleEvent]?: boolean;
  [TaskSchedulerEvent.removeScheduleEvent]?: boolean;
  [WorkflowSignalEvent.loadWorkflowsEvent]?: boolean;
}
