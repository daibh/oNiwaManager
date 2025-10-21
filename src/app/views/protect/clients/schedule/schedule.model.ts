import { WorkflowSignalEvent } from "../../workflow/workflow.model";

export enum SchedulerEvent {
  createOrUpdateScheduleEvent = 'CreateOrUpdateScheduleEvent',
};

export interface ISchedulerLoadState {
  [WorkflowSignalEvent.loadWorkflowsEvent]?: boolean;
  [SchedulerEvent.createOrUpdateScheduleEvent]?: boolean;
}