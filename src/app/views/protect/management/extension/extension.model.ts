export enum ExtensionSignalEvent {
  loadPartialExtensionsEvent = 'LoadPartialExtensionsEvent',
  loadExtensionsEvent = 'loadExtensionsEvent',
  loadedExtensionsEvent = 'LoadedExtensionsEvent',
  loadedPartialExtensionsEvent = 'LoadedPartialExtensionsEvent',
  createExtensionEvent = 'CreateExtensionEvent',
};

export interface IExtensionLoadState {
  [ExtensionSignalEvent.loadPartialExtensionsEvent]?: boolean;
  [ExtensionSignalEvent.createExtensionEvent]?: boolean;
}