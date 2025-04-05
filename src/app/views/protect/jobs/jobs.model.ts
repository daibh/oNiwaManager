export enum JobEvent {
  loadJobsEvent = 'LoadJobsEvent',
  loadedJobsEvent = 'LoadedJobsEvent',
  executeCommandEvent = 'ExecuteCommandEvent'
};

export interface IJobLoadState {
  [JobEvent.loadJobsEvent]?: boolean;
}