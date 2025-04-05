import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { SignalrService } from "../../../../core/services";
import { IPaginator, IQueryParam } from "@share/models";
import { IUser, UserSignalEvent } from "./user.model";

@Injectable()
export class UserService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _data = signal<IPaginator<IUser>>(this._default);
  private readonly _isLoading = signal<boolean>(true);
  private readonly _param = signal<IQueryParam>({});

  private readonly _loadedUsersEventFn = (data: IPaginator<IUser>) => {
    console.log('_onLoadedUsers', data);
    this._data.set(data);
    this._isLoading.set(false);
  }
  private readonly _createdUserEventFn = () => this.loadUsers(this.param());

  readonly isLoading = computed(() => this._isLoading());
  readonly data = computed(() => this._data());
  readonly param = computed(() => this._param());

  constructor() {
    this._signalService.addEventListener(UserSignalEvent.loadedUsersEvent, this._loadedUsersEventFn);
    this._signalService.addEventListener(UserSignalEvent.createdUserEvent, this._createdUserEventFn);
  }

  loadUsers(param: IQueryParam): void {
    this._isLoading.set(true);
    this._param.set(param);
    this._signalService.dispatch(UserSignalEvent.loadUsersEvent, param);
  }

  createUser(user: unknown): void {
    this._signalService.dispatch(UserSignalEvent.createUserEvent, user);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener(UserSignalEvent.loadedUsersEvent);
    this._signalService.removeEventListener(UserSignalEvent.createdUserEvent);
  }
}