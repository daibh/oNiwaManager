import { ExtensionSignalEvent } from "../extension/extension.model";
import { ProxySignalEvent } from "../proxy/proxy.model";

export enum BrowserSignalEvent {
  loadPartialProfilesEvent = 'LoadPartialProfilesEvent',
  loadProfilesEvent = 'LoadProfilesEvent',
  loadProfileEvent = 'LoadProfileEvent',
  loadedProfileEvent = 'LoadedProfileEvent',
  loadedProfilesEvent = 'LoadedProfilesEvent',
  loadedPartialProfilesEvent = 'LoadedPartialProfilesEvent',
  createOrUpdateProfileEvent = 'CreateOrUpdateProfileEvent',
};

export interface IBrowserLoadState {
  [BrowserSignalEvent.loadPartialProfilesEvent]?: boolean;
  [BrowserSignalEvent.loadProfileEvent]?: boolean;
  [BrowserSignalEvent.createOrUpdateProfileEvent]?: boolean;
  [ExtensionSignalEvent.loadExtensionsEvent]?: boolean;
  [ProxySignalEvent.loadProxiesEvent]?: boolean;
}