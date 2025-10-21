import { UserSignalEvent } from "../management/user/user.model";

export enum ClientEvent {
  loadClientsEvent = 'LoadClientsEvent',
  loadedClientsEvent = 'LoadedClientsEvent',
  createOrUpdateClientEvent = 'CreateOrUpdateClientEvent',
  requestClientActivationTokenEvent = 'RequestClientActivationTokenEvent',
  requestedClientActivationTokenEvent = 'RequestedClientActivationTokenEvent',
  configureDriverEvent = 'ConfigureDriverEvent',
};

export interface IClientLoadState {
  [ClientEvent.loadClientsEvent]?: boolean;
  [ClientEvent.createOrUpdateClientEvent]?: boolean;
  [ClientEvent.requestClientActivationTokenEvent]?: boolean;
  [UserSignalEvent.loadUsersEvent]?: boolean;
}