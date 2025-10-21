import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "../../../../core/services";
import { IPaginator, IQueryParam } from "@share/models";
import { ProxySignalEvent, IProxyLoadState } from "./proxy.model";
import { IProxy } from "../../protected.model";

@Injectable()
export class ProxyService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _proxyData = signal<IPaginator<IProxy>>(this._default);
  private readonly _proxy = signal<IProxy | undefined>(undefined);
  private readonly _isLoading = signal<IProxyLoadState>({});
  private readonly _param = signal<IQueryParam | undefined>(undefined);

  private readonly updateLoadState = (event: keyof IProxyLoadState, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedPartialProxiesEventFn = (data: IPaginator<IProxy>) => {
    console.log('_loadedPartialProxiesEventFn', data);
    this._proxyData.set(data);
    this.updateLoadState(ProxySignalEvent.loadPartialProxiesEvent, false);
    this.updateLoadState(ProxySignalEvent.createOrUpdateProxyEvent, false);
  }

  private readonly _loadedProxyEventFn = (data: IProxy) => {
    console.log('_loadedProxyEventFn', data);
    this._proxy.set(data);
    this.updateLoadState(ProxySignalEvent.loadProxyEvent, true);
  }

  private readonly _loadProxiesEventFn = () => {
    console.log('_loadProxiesEventFn', this.param());
    this.loadBrowserProfiles(this.param());
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly profileData = computed(() => this._proxyData());
  readonly proxy = computed(() => this._proxy());
  readonly param = computed(() => this._param());

  constructor() {
    this._signalService.addEventListener(ProxySignalEvent.loadedPartialProxiesEvent, this._loadedPartialProxiesEventFn);
    this._signalService.addEventListener(ProxySignalEvent.loadedProxyEvent, this._loadedProxyEventFn);
    this._signalService.addEventListener(ProxySignalEvent.loadProxiesEvent, this._loadProxiesEventFn);
  }

  loadBrowserProfiles(param?: IQueryParam): void {
    this.updateLoadState(ProxySignalEvent.loadPartialProxiesEvent, false);
    this._param.set(param);
    this._signalService.dispatch(ProxySignalEvent.loadPartialProxiesEvent, param);
  }

  loadBrowserProfile(id: string): void {
    this.updateLoadState(ProxySignalEvent.loadProxyEvent, false);
    this._signalService.dispatch(ProxySignalEvent.loadProxyEvent, id);
  }

  createOrUpdateProfile(profile: unknown): void {
    this.updateLoadState(ProxySignalEvent.createOrUpdateProxyEvent, true);
    this._signalService.dispatch(ProxySignalEvent.createOrUpdateProxyEvent, profile);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(ProxySignalEvent.loadedPartialProxiesEvent);
    this._signalService.removeEventListener(ProxySignalEvent.loadProxiesEvent);
    this._signalService.removeEventListener(ProxySignalEvent.loadedProxyEvent);
  }
}