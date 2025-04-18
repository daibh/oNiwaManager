import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { IPaginator, IQueryParam } from "@share/models";
import { ClientEvent, IClientLoadState } from "./clients.model";
import { SignalrService } from "@core/services";
import { IClient, IProfileStack, TerminalRequest } from "../protected.model";
import { IUser, UserSignalEvent } from "../management/user/user.model";

@Injectable()
export class ClientService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _data = signal<IPaginator<IClient>>(this._default);
  private readonly _profiles = signal<IProfileStack[]>([]);
  private readonly _users = signal<IPaginator<IUser>>(this._default);
  private readonly _item = signal<IClient | undefined>(undefined);
  private readonly _isLoading = signal<IClientLoadState>({});
  private readonly _param = signal<IQueryParam>({});

  private readonly updateLoadState = (event: keyof IClientLoadState, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedClientsEventFn = (data: IPaginator<IClient>) => {
    this._data.set(data);
    this.updateLoadState(ClientEvent.loadClientsEvent, false);
  }

  private readonly _loadClientsEventFn = () => {
    this.updateLoadState(ClientEvent.createOrUpdateClientEvent, false);
    this.loadData(this.param());
  }

  private readonly _loadClientEventFn = (clientId: string) => {
    this.loadClient(clientId);
  }

  private readonly _requestedClientActivationTokenEventFn = async (data: string) => {
    await navigator.clipboard.writeText(data);
    this.updateLoadState(ClientEvent.requestClientActivationTokenEvent, true);
  }

  private readonly _loadedUsersEventFn = (data: IPaginator<IUser>) => {
    console.log('_onLoadedUsers', data);
    this._users.set(data);
    this.updateLoadState(UserSignalEvent.loadUsersEvent, true);
  }

  private readonly _loadedClientEventFn = (data: IProfileStack[]) => {
    this._profiles.set(data);
    this.updateLoadState(ClientEvent.loadClientEvent, false);
    this.updateLoadState(ClientEvent.makeProfileRequestEvent, false);
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly data = computed(() => this._data());
  readonly profiles = computed(() => this._profiles());
  readonly users = computed(() => this._users());
  readonly item = computed(() => this._item());
  readonly param = computed(() => this._param());

  constructor() {
    this._signalService.addEventListener(ClientEvent.loadedClientsEvent, this._loadedClientsEventFn);
    this._signalService.addEventListener(ClientEvent.loadedClientEvent, this._loadedClientEventFn);
    this._signalService.addEventListener(ClientEvent.loadClientsEvent, this._loadClientsEventFn);
    this._signalService.addEventListener(ClientEvent.loadClientEvent, this._loadClientEventFn);
    this._signalService.addEventListener(ClientEvent.requestedClientActivationTokenEvent, this._requestedClientActivationTokenEventFn);
    this._signalService.addEventListener(UserSignalEvent.loadedUsersEvent, this._loadedUsersEventFn);
  }

  loadData(param: IQueryParam): void {
    this.updateLoadState(ClientEvent.loadClientsEvent, true);
    this._param.set(param);
    this._signalService.dispatch(ClientEvent.loadClientsEvent, param);
  }

  loadUsers(param: IQueryParam): void {
    this.updateLoadState(UserSignalEvent.loadUsersEvent, false);
    this._signalService.dispatch(UserSignalEvent.loadUsersEvent, param);
  }

  loadClient(itemId: string): void {
    this.updateLoadState(ClientEvent.loadClientEvent, true);
    this._signalService.dispatch(ClientEvent.loadClientEvent, itemId);
  }

  createOrUpdate(item: Partial<IClient>): void {
    this.updateLoadState(ClientEvent.createOrUpdateClientEvent, true);
    this._signalService.dispatch(ClientEvent.createOrUpdateClientEvent, item);
  }

  requestAccessToken(itemId: string): void {
    this.updateLoadState(ClientEvent.requestClientActivationTokenEvent, false);
    this._signalService.dispatch(ClientEvent.requestClientActivationTokenEvent, itemId);
  }

  makeProfileRequest(clientId: string, profileIdList: string[], command: TerminalRequest): void {
    if(!profileIdList?.length)
      return;

    this.updateLoadState(ClientEvent.makeProfileRequestEvent, true);
    this._signalService.dispatch(ClientEvent.makeProfileRequestEvent, clientId, profileIdList, command);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(ClientEvent.loadedClientsEvent);
    this._signalService.removeEventListener(ClientEvent.loadedClientEvent);
    this._signalService.removeEventListener(ClientEvent.loadClientsEvent);
    this._signalService.removeEventListener(ClientEvent.loadClientEvent);
    this._signalService.removeEventListener(ClientEvent.requestedClientActivationTokenEvent);
    this._signalService.removeEventListener(UserSignalEvent.loadedUsersEvent);
  }
}