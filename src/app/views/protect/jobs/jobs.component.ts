import { DatePipe, LowerCasePipe, NgIf } from "@angular/common";
import { Component, computed, inject, Signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLinkWithHref, RouterOutlet } from "@angular/router";
import { PaginationComponent, TableColumnDirective, TableComponent } from "@share/components";
import { IPaginator } from "@share/models";
import { isDefined } from "@share/operators/common.operator";
import { tap } from "rxjs";
import { JobService } from "./jobs.service";
import { JobEvent } from "./jobs.model";
import { IScheduledJob } from "../protected.model";

@Component({
  selector: 'onw-jobs',
  templateUrl: './jobs.component.html',
  styleUrl: './jobs.component.scss',
  imports: [
    NgIf,
    RouterLinkWithHref,
    ReactiveFormsModule,
    TableComponent,
    TableColumnDirective,
    PaginationComponent,
    DatePipe,
    LowerCasePipe,
    RouterOutlet
  ],
  providers: [JobService]
})
export class JobsComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(JobService);

  readonly formGroup: FormGroup = new FormGroup({
    term: new FormControl(),
    category: new FormControl('*')
  });

  get isShowOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  isLoading: Signal<boolean> = computed(() => this._service.isLoading()[JobEvent.loadJobsEvent] ?? false);
  isRefeshing: Signal<boolean> = computed(() => this._service.isLoading()[JobEvent.loadJobsEvent] ?? false);

  get data(): Signal<IPaginator<IScheduledJob>> {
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

  stopScheduledJob($event: MouseEvent, job: IScheduledJob): void {
    $event.preventDefault();
    $event.stopPropagation();
    
    console.log(job);
    this._service.stopScheduledJob(job);
  }

  onPageChanged($event: number): void {
    this.page = $event;
    this._loadData();
  }
}