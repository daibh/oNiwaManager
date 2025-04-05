import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "../../../../core/services";
import { IPaginator, IQueryParam } from "@share/models";
import { BrowserSignalEvent, IBrowserLoadState } from "./browser.model";
import { IExtension, IProfile } from "../../protected.model";
import { ExtensionSignalEvent } from "../extension/extension.model";

@Injectable()
export class BrowserService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _profileData = signal<IPaginator<IProfile>>(this._default);
  private readonly _extensions = signal<IExtension[]>([]);
  private readonly _profile = signal<IProfile | undefined>(undefined);
  private readonly _isLoading = signal<IBrowserLoadState>({});
  private readonly _param = signal<IQueryParam>({});
  private readonly _profileParam = signal<IQueryParam | undefined>(undefined);

  private readonly updateLoadState = (event: keyof IBrowserLoadState, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedPartialProfilesEventFn = (data: IPaginator<IProfile>) => {
    console.log('_loadedProfilesFn', data);
    this._profileData.set(data);
    this.updateLoadState(BrowserSignalEvent.loadPartialProfilesEvent, false);
    this.updateLoadState(BrowserSignalEvent.createOrUpdateProfileEvent, false);
  }

  private readonly _loadedProfileEventFn = (data: IProfile) => {
    console.log('_loadedProfileEventFn', data);
    this._profile.set(data);
    this.updateLoadState(BrowserSignalEvent.loadProfileEvent, true);
  }

  private readonly _loadProfilesEventFn = () => {
    console.log('_loadProfilesEventFn', this.profileParam());
    this.loadBrowserProfiles(this.profileParam());
  }

  private readonly _loadedExtensionsEventFn = (data: IExtension[]) => {
    console.log('_loadedExtensionsFn', data);
    this._extensions.set(data);
    this.updateLoadState(ExtensionSignalEvent.loadExtensionsEvent, true);
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly profileData = computed(() => this._profileData());
  readonly extensions = computed(() => this._extensions());
  readonly profile = computed(() => this._profile());
  readonly param = computed(() => this._param());
  readonly profileParam = computed(() => this._profileParam());

  constructor() {
    this._signalService.addEventListener(BrowserSignalEvent.loadedPartialProfilesEvent, this._loadedPartialProfilesEventFn);
    this._signalService.addEventListener(BrowserSignalEvent.loadedProfileEvent, this._loadedProfileEventFn);
    this._signalService.addEventListener(BrowserSignalEvent.loadProfilesEvent, this._loadProfilesEventFn);
    this._signalService.addEventListener(ExtensionSignalEvent.loadedExtensionsEvent, this._loadedExtensionsEventFn);
  }

  loadBrowserProfiles(param?: IQueryParam): void {
    this.updateLoadState(BrowserSignalEvent.loadPartialProfilesEvent, false);
    this._profileParam.set(param);
    this._signalService.dispatch(BrowserSignalEvent.loadPartialProfilesEvent, param);
  }

  loadBrowserProfile(id: string): void {
    this.updateLoadState(BrowserSignalEvent.loadProfileEvent, false);
    this._signalService.dispatch(BrowserSignalEvent.loadProfileEvent, id);
  }

  loadExtensions(): void {
    this.updateLoadState(ExtensionSignalEvent.loadExtensionsEvent, false);
    this._signalService.dispatch(ExtensionSignalEvent.loadExtensionsEvent);
  }

  createOrUpdateProfile(profile: unknown): void {
    this.updateLoadState(BrowserSignalEvent.createOrUpdateProfileEvent, true);
    this._signalService.dispatch(BrowserSignalEvent.createOrUpdateProfileEvent, profile);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(BrowserSignalEvent.loadedPartialProfilesEvent);
    this._signalService.removeEventListener(BrowserSignalEvent.loadProfilesEvent);
    this._signalService.removeEventListener(BrowserSignalEvent.loadedProfileEvent);
    this._signalService.removeEventListener(ExtensionSignalEvent.loadedPartialExtensionsEvent);
  }
}