import { DatePipe, NgIf } from "@angular/common";
import { Component, computed, inject, Signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router, RouterLinkWithHref, RouterOutlet } from "@angular/router";
import { PaginationComponent, TableColumnDirective, TableComponent, ToggleControl } from "@share/components";
import { IPaginator } from "@share/models";
import { isDefined } from "@share/operators/common.operator";
import { tap } from "rxjs";
import { TaskSchedulerService } from "./task-scheduler.service";
import { TaskSchedulerEvent } from "./task-scheduler.model";
import { IScheduler, TaskScheduler } from "../protected.model";
import { ProtectedService } from "../protected.service";

@Component({
  selector: 'onw-task-scheduler',
  templateUrl: './task-scheduler.component.html',
  styleUrl: './task-scheduler.component.scss',
  imports: [
    NgIf,
    RouterLinkWithHref,
    ReactiveFormsModule,
    FormsModule,
    ToggleControl,
    TableComponent,
    TableColumnDirective,
    PaginationComponent,
    DatePipe,
    RouterOutlet
  ],
  providers: [TaskSchedulerService]
})
export class TaskSchedulerComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(TaskSchedulerService);
  private readonly _protectedService = inject(ProtectedService);
  private readonly _router = inject(Router);

  readonly formGroup: FormGroup = new FormGroup({
    term: new FormControl(),
    category: new FormControl('*')
  });

  get isOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  get isOffCanvas(): boolean {
    return this.isOutlet && !this.isModal;
  }

  get isModal(): boolean {
    return this.isOutlet && this._router.url.startsWith('/task-schedulers/execute');
  }

  isLoading: Signal<boolean> = computed(() => this._service.isLoading()[TaskSchedulerEvent.loadSchedulesEvent] ?? false);

  get data(): Signal<IPaginator<IScheduler>> {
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

  isConnectedClient(item: IScheduler): boolean {
    return this._protectedService.clientProcess().some(_ => _.clientId === item.clientId && isDefined(_.connectionId));
  }

  executeSchedule($event: MouseEvent, itemId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._service.executeSchedule(itemId);
  }

  editTaskScheduler($event: MouseEvent, itemId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._router.navigate(['/', 'task-schedulers', 'edit', itemId]);
  }

  removeSchedule($event: MouseEvent, itemId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._service.remove(itemId);
  }

  onPageChanged($event: number): void {
    this.page = $event;
    this._loadData();
  }
}