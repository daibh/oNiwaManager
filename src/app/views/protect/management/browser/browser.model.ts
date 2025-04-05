export enum BrowserSignalEvent {
  loadPartialProfilesEvent = 'LoadPartialProfilesEvent',
  loadProfilesEvent = 'loadProfilesEvent',
  loadedPartialProfilesEvent = 'LoadedPartialProfilesEvent',
  createProfileEvent = 'CreateProfileEvent',
};

export interface IBrowserLoadState {
  [BrowserSignalEvent.loadPartialProfilesEvent]?: boolean;
  [BrowserSignalEvent.createProfileEvent]?: boolean;
}