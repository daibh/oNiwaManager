export enum TerminalEvent {
  loadClientEvent = 'LoadClientEvent',
  loadedClientEvent = 'LoadedClientEvent',
  createOrUpdateDeviceEvent = 'CreateOrUpdateDeviceEvent',
  makeProfileRequestEvent = 'MakeProfileRequestEvent',
  wakeClientEvent = 'WakeClientEvent',
  wakedClientEvent = 'WakedClientEvent',
  terminateClientProcessEvent = 'TerminateClientProcessEvent',
};

export interface TerminalEventState {
  [TerminalEvent.createOrUpdateDeviceEvent]?: boolean;
  [TerminalEvent.loadClientEvent]?: boolean;
  [TerminalEvent.makeProfileRequestEvent]?: boolean;
  [TerminalEvent.wakeClientEvent]?: boolean;
}