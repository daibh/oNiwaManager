import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "@core/services";
import { TerminalEvent, TerminalEventState } from "./terminal.model";
import { IDevice, TerminalRequest } from "../../protected.model";

@Injectable()
export class TerminalService implements OnDestroy {
  private readonly _signalService = inject(SignalrService);
  private readonly _devices = signal<IDevice[]>([]);
  private readonly _isLoading = signal<TerminalEventState>({});

  private readonly updateLoadState = (event: keyof TerminalEventState, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadClientEventFn = (clientId: string) => {
    this.loadClient(clientId);
  }

  private readonly _loadedClientEventFn = (data: IDevice[]) => {
    this._devices.set(data);
    this.updateLoadState(TerminalEvent.loadClientEvent, false);
  }

  private readonly _wakedClientEventFn = () => {
    this.updateLoadState(TerminalEvent.wakeClientEvent, false);
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly devices = computed(() => this._devices());

  constructor() {
    this._signalService.addEventListener(TerminalEvent.loadedClientEvent, this._loadedClientEventFn);
    this._signalService.addEventListener(TerminalEvent.loadClientEvent, this._loadClientEventFn);
    this._signalService.addEventListener(TerminalEvent.wakedClientEvent, this._wakedClientEventFn);
  }

  loadClient(itemId: string): void {
    this.updateLoadState(TerminalEvent.loadClientEvent, true);
    this._signalService.dispatch(TerminalEvent.loadClientEvent, itemId);
  }


  wakeupClient(clientId: string): void {
    this.updateLoadState(TerminalEvent.wakeClientEvent, true);
    this._signalService.dispatch(TerminalEvent.wakeClientEvent, clientId);
  }

  terminateClient(clientId: string): void {
    this.updateLoadState(TerminalEvent.wakeClientEvent, true);
    this._signalService.dispatch(TerminalEvent.terminateClientProcessEvent, clientId);
  }

  createOrUpdateDriver(item: Partial<IDevice>): void {
    this.updateLoadState(TerminalEvent.createOrUpdateDeviceEvent, true);
    this._signalService.dispatch(TerminalEvent.createOrUpdateDeviceEvent, item);
  }

  makeProfileRequest(clientId: string, profileIdList: string[], command: TerminalRequest): void {
    if (!profileIdList?.length)
      return;

    this.updateLoadState(TerminalEvent.makeProfileRequestEvent, true);
    this._signalService.dispatch(TerminalEvent.makeProfileRequestEvent, clientId, profileIdList, command);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(TerminalEvent.loadedClientEvent);
    this._signalService.removeEventListener(TerminalEvent.loadClientEvent);
    this._signalService.removeEventListener(TerminalEvent.wakedClientEvent);
  }
}