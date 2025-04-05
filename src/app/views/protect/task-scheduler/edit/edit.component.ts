import { Component, computed, inject, OnInit, signal } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { TaskSchedulerService } from "../task-scheduler.service";
import { isDefined } from "@share/operators";
import { SegmentControl, IOption } from "@share/components";
import { ListControl } from "@share/components/form-controls";
import { ToggleControl } from "@share/components";
import { toObservable } from "@angular/core/rxjs-interop";
import { TaskSchedulerEvent } from "../task-scheduler.model";
import { filter, Subject, takeUntil, tap } from "rxjs";

@Component({
  selector: 'onw-task-scheduler-edit',
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    SegmentControl,
    ListControl,
    ToggleControl
  ],
  providers: []
})
export class EditComponent implements OnInit {
  private readonly _service = inject(TaskSchedulerService);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _fb = inject(FormBuilder);
  private readonly _router = inject(Router);
  private readonly _destroy$ = new Subject();

  readonly formGroup!: FormGroup;
  readonly whenCompletedOptions: IOption<string>[] = [
    { label: 'Close', value: 'Close' },
    { label: 'Replay', value: 'Replay' },
    { label: 'Keep open', value: 'KeepOpen' }
  ];
  readonly isDirty = signal(false);
  readonly isLoaded = computed(() => this._service.isLoading()[TaskSchedulerEvent.loadScheduleEvent] ?? false);
  readonly loadSubject$ = toObservable(this.isLoaded);
  readonly isEdit = computed(() => isDefined(this._activatedRoute.snapshot.params['id']));
  readonly id = computed(() => this._activatedRoute.snapshot.params['id'] ?? '');

  isUpdate = computed(() => isDefined(this._activatedRoute.snapshot.params['id']));
  profileOptions = computed(() => this._service.profileDetails().map((x) => ({ label: x.name, value: x.id })));
  workflowOptions = computed(() => this._service.workflows().items.map(({ id, name }) => ({ label: name, value: id })));

  constructor() {
    this.formGroup = this._fb.group({
      id: [this.id()],
      name: ['', Validators.required],
      profileIdList: [[], Validators.required],
      workflowIdList: [[]],
      onCompleted: ['Close', Validators.required],
      activeCookies: [false],
      isMobile: [false]
    });

    this._service.loadProfileDetails();
    this._service.loadWorkflows({});
  }

  ngOnInit(): void {
    this._initialize();
  }

  private _initialize(): void {
    if (!this.isEdit())
      return;

    this.loadSubject$.pipe(
      takeUntil(this._destroy$),
      filter(_ => _),
      tap(() => {
        console.log('----------', this._service.taskScheduler());
        this.formGroup.patchValue(this._service.taskScheduler()!);
      })
    ).subscribe();

    this._service.loadTaskScheduler(this.id());
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();
    this.isDirty.set(true);

    if (this.formGroup.invalid) {
      return;
    }

    const data = this.formGroup.getRawValue();

    console.log(data);
    this._service.createOrUpdate({ ...data, workflowIdList: data.workflowIdList ?? [] });
    this._router.navigate(['', 'task-scheduler']);
  }

}