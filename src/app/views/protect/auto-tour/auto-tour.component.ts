import { DatePipe } from "@angular/common";
import { Component, inject, Signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLinkWithHref, RouterOutlet } from "@angular/router";
import { PaginationComponent, TableColumnDirective, TableComponent } from "@share/components";
import { IPaginator } from "@share/models";
import { isDefined } from "@share/operators/common.operator";
import { tap } from "rxjs";
import { TourService } from "./tour.service";
import { Tour } from "./tour.model";

@Component({
  selector: 'onw-auto-tour',
  templateUrl: './auto-tour.component.html',
  styleUrl: './auto-tour.component.scss',
  standalone: true,
  imports: [
    RouterLinkWithHref,
    ReactiveFormsModule,
    TableComponent,
    TableColumnDirective,
    PaginationComponent,
    DatePipe,
    RouterOutlet
  ],
  providers: [TourService]
})
export class AutoTourComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(TourService);

  readonly formGroup: FormGroup = new FormGroup({
    term: new FormControl(),
    category: new FormControl('*')
  });

  get isShowOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  get isLoading(): Signal<boolean> {
    return this._service.isLoading;
  }

  get data(): Signal<IPaginator<Tour>> {
    return this._service.data;
  }

  page = 1;
  size = 10;

  constructor() {
    this.formGroup.valueChanges.pipe(
      takeUntilDestroyed(),
      tap(() => {
        this._loadData();
      })
    ).subscribe();

    this._loadData();
  }

  ngOnInit(): void {
    this.formGroup.patchValue({ term: '' });
  }

  private _loadData(): void {
    this._service.loadData({ page: this.page, pageSize: this.size });
  }

  onPageChanged($event: number): void {
    this.page = $event;
    this._loadData();
  }

  takeTheTour($event: MouseEvent, tour: Tour): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._service.takeTheTour(tour);
  }
}