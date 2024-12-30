import { computed, inject, Injectable, OnDestroy, signal } from "@angular/core";
import { IPaginator, IQueryParam } from "@share/models";
import { Tour } from "./tour.model";
import { SignalrService } from "@core/services";

@Injectable()
export class TourService implements OnDestroy {
  private readonly _default = { items: [], totalRecords: 0 };
  private readonly _signalService = inject(SignalrService);
  private readonly _data = signal<IPaginator<Tour>>(this._default);
  private readonly _isLoading = signal<boolean>(true);
  private readonly _param = signal<IQueryParam>({});

  private readonly _onLoadedTours = (data: IPaginator<Tour>) => {
    this._data.set(data);
    this._isLoading.set(false);
  }
  private readonly _onCreatedUser = () => this.loadData(this.param());

  readonly isLoading = computed(() => this._isLoading());
  readonly data = computed(() => this._data());
  readonly param = computed(() => this._param());

  constructor() {
    this._signalService.addEventListener('loadedTours', this._onLoadedTours);
    this._signalService.addEventListener('createdTour', this._onCreatedUser);
  }

  loadData(param: IQueryParam): void {
    this._isLoading.set(true);
    this._param.set(param);
    this._signalService.dispatch('loadTours', param);
  }

  create(tour: Tour): void {
    this._signalService.dispatch('createTour', tour);
  }

  takeTheTour(tour: Tour): void {
    this._signalService.dispatch('automation', tour.id);
  }

  ngOnDestroy(): void {
    this._signalService.removeEventListener('loadedTours');
    this._signalService.removeEventListener('createdTour');
  }
}