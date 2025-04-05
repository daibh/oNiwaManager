import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "../../../../core/services";
import { IPaginator, IQueryParam } from "@share/models";
import { BrowserSignalEvent, IBrowserLoadState } from "./browser.model";
import { IProfile } from "../../protected.model";

@Injectable()
export class BrowserService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _profileData = signal<IPaginator<IProfile>>(this._default);
  private readonly _isLoading = signal<IBrowserLoadState>({});
  private readonly _param = signal<IQueryParam>({});
  private readonly _profileParam = signal<IQueryParam | undefined>(undefined);

  private readonly updateLoadState = (event: BrowserSignalEvent, isLoading: boolean): void => this._isLoading.update((state) => ({ ...state, [event]: isLoading }));

  private readonly _loadedPartialProfilesEventFn = (data: IPaginator<IProfile>) => {
    console.log('_loadedProfilesFn', data);
    this._profileData.set(data);
    this.updateLoadState(BrowserSignalEvent.loadPartialProfilesEvent, false);
  }
  private readonly _loadProfilesEventFn = () => {
    console.log('_loadProfilesEventFn', this.profileParam());
    this.loadBrowserProfiles(this.profileParam());
  }

  readonly isLoading = computed(() => this._isLoading());
  readonly profileData = computed(() => this._profileData());
  readonly param = computed(() => this._param());
  readonly profileParam = computed(() => this._profileParam());

  constructor() {
    this._signalService.addEventListener(BrowserSignalEvent.loadedPartialProfilesEvent, this._loadedPartialProfilesEventFn);
    this._signalService.addEventListener(BrowserSignalEvent.loadProfilesEvent, this._loadProfilesEventFn);
  }

  loadBrowserProfiles(param?: IQueryParam): void {
    this.updateLoadState(BrowserSignalEvent.loadPartialProfilesEvent, false);
    this._profileParam.set(param);
    this._signalService.dispatch(BrowserSignalEvent.loadPartialProfilesEvent, param);
  }

  createBrowserProfile(profile: unknown): void {
    this._signalService.dispatch(BrowserSignalEvent.createProfileEvent, profile);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(BrowserSignalEvent.loadedPartialProfilesEvent);
    this._signalService.removeEventListener(BrowserSignalEvent.loadProfilesEvent);
  }
}