export enum ProxySignalEvent {
  loadPartialProxiesEvent = 'LoadPartialProxiesEvent',
  loadProxiesEvent = 'LoadProxiesEvent',
  loadProxyEvent = 'LoadProxyEvent',
  loadedProxyEvent = 'LoadedProxyEvent',
  loadedProxiesEvent = 'LoadedProxiesEvent',
  loadedPartialProxiesEvent = 'LoadedPartialProxiesEvent',
  createOrUpdateProxyEvent = 'CreateOrUpdateProxyEvent',
};

export interface IProxyLoadState {
  [ProxySignalEvent.loadPartialProxiesEvent]?: boolean;
  [ProxySignalEvent.loadProxyEvent]?: boolean;
  [ProxySignalEvent.createOrUpdateProxyEvent]?: boolean;
}