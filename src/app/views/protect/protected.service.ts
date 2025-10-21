import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "@core/services";
import { IClientProcess, IDeviceProcess, ProtectedEvent } from "./protected.model";

@Injectable()
export class ProtectedService implements OnDestroy {
  private readonly _signalService = inject(SignalrService);
  private readonly _clientProcess = signal<IClientProcess[]>([]);
  private readonly _deviceProcess = signal<IDeviceProcess[]>([]);

  readonly clientProcess = computed(() => this._clientProcess());
  readonly deviceProcess = computed(() => this._deviceProcess());

  private readonly _loadedClientProcessEventFn = (data: IClientProcess[]) => {
    console.log('_loadedClientProcessEventFn', data);
    this._clientProcess.set(data);
  }

  private readonly _loadedDeviceProcessEventFn = (data: IDeviceProcess[]) => {
    console.log('_loadedDeviceProcessEventFn', data);
    this._deviceProcess.set(data);
  }

  constructor() {
    this._signalService.addEventListener(ProtectedEvent.loadedClientProcessEvent, this._loadedClientProcessEventFn);
    this._signalService.addEventListener(ProtectedEvent.loadedDeviceProcessEvent, this._loadedDeviceProcessEventFn);
  }

  loadProcesses(): void {
    this._signalService.dispatch(ProtectedEvent.loadClientProcessEvent);
    this._signalService.dispatch(ProtectedEvent.loadDeviceProcessEvent);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(ProtectedEvent.loadedClientProcessEvent);
    this._signalService.removeEventListener(ProtectedEvent.loadedDeviceProcessEvent);
  }
}