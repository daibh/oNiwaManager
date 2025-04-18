import { UserSignalEvent } from "../management/user/user.model";

export enum ClientEvent {
  loadClientsEvent = 'LoadClientsEvent',
  loadedClientsEvent = 'LoadedClientsEvent',
  loadOnlineClientsEvent = 'LoadOnlineClientsEvent',
  loadedOnlineClientsEvent = 'LoadedOnlineClientsEvent',
  createOrUpdateClientEvent = 'CreateOrUpdateClientEvent',
  requestClientActivationTokenEvent = 'RequestClientActivationTokenEvent',
  requestedClientActivationTokenEvent = 'RequestedClientActivationTokenEvent',
  loadClientEvent = 'LoadClientEvent',
  loadedClientEvent = 'LoadedClientEvent',
  makeProfileRequestEvent = 'MakeProfileRequestEvent'
};

export interface IClientLoadState {
  [ClientEvent.loadClientsEvent]?: boolean;
  [ClientEvent.loadOnlineClientsEvent]?: boolean;
  [ClientEvent.createOrUpdateClientEvent]?: boolean;
  [ClientEvent.requestClientActivationTokenEvent]?: boolean;
  [UserSignalEvent.loadUsersEvent]?: boolean;
  [ClientEvent.loadClientEvent]?: boolean;
  [ClientEvent.makeProfileRequestEvent]?: boolean;
}