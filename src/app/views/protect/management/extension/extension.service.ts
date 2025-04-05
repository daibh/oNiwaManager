import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "../../../../core/services";
import { IPaginator, IQueryParam } from "@share/models";
import { ExtensionSignalEvent, IExtensionLoadState } from "./extension.model";
import { IExtension } from "../../protected.model";

@Injectable()
export class ExtensionService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _extensionData = signal<IPaginator<IExtension>>(this._default);
  private readonly _isLoading = signal<IExtensionLoadState>({});
  private readonly _param = signal<IQueryParam>({});
  private readonly _extensionParam = signal<IQueryParam | undefined>(undefined);

  private readonly updateLoadState = (event: ExtensionSignalEvent, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedPartialExtensionsEventFn = (data: IPaginator<IExtension>) => {
    console.log('_loadedExtensionsFn', data);
    this._extensionData.set(data);
    this.updateLoadState(ExtensionSignalEvent.loadPartialExtensionsEvent, false);
  }
  private readonly _loadExtensionsEventFn = () => {
    console.log('_loadExtensionsEventFn', this.extensionParam());
    this.loadExtensions(this.extensionParam());
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly extensionData = computed(() => this._extensionData());
  readonly param = computed(() => this._param());
  readonly extensionParam = computed(() => this._extensionParam());

  constructor() {
    this._signalService.addEventListener(ExtensionSignalEvent.loadedPartialExtensionsEvent, this._loadedPartialExtensionsEventFn);
    this._signalService.addEventListener(ExtensionSignalEvent.loadExtensionsEvent, this._loadExtensionsEventFn);
  }

  loadExtensions(param?: IQueryParam): void {
    this.updateLoadState(ExtensionSignalEvent.loadPartialExtensionsEvent, false);
    this._extensionParam.set(param);
    this._signalService.dispatch(ExtensionSignalEvent.loadPartialExtensionsEvent, param);
  }

  createExtension(extension: unknown): void {
    this._signalService.dispatch(ExtensionSignalEvent.createExtensionEvent, extension);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(ExtensionSignalEvent.loadedPartialExtensionsEvent);
    this._signalService.removeEventListener(ExtensionSignalEvent.loadExtensionsEvent);
  }
}