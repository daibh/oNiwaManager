import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "@core/services";
import { IClientConnection, ProtectedEvent } from "./protected.model";

@Injectable()
export class ProtectedService implements OnDestroy {
  private readonly _signalService = inject(SignalrService);
  private readonly _client = signal<IClientConnection>({});

  private readonly _loadedClientsEventFn = (client: IClientConnection) => {
    console.log('_loadedClientsFn', client);
    this._client.set(client);
  }

  readonly client = computed(() => this._client());

  constructor() {
    this._signalService.addEventListener(ProtectedEvent.loadedClientsEvent, this._loadedClientsEventFn);
  }

  loadClients(): void {
    console.log('loadClients');
    this._signalService.dispatch(ProtectedEvent.loadClientsEvent);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(ProtectedEvent.loadedClientsEvent);
  }
}