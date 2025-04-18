import { Component, computed, inject, OnInit, signal } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { WorkflowService } from "../workflow.service";
import { isDefined } from "@share/operators/common.operator";
import { WorkflowSignalEvent } from "../workflow.model";
import { toObservable } from "@angular/core/rxjs-interop";
import { filter, Subject, takeUntil, tap } from "rxjs";

@Component({
  selector: 'onw-workflow-edit',
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  providers: []
})
export class EditComponent implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _service = inject(WorkflowService);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _router = inject(Router);
  private readonly _destroy$ = new Subject();

  readonly formGroup!: FormGroup;

  readonly isDirty = signal(false);
  readonly isLoaded = computed(() => this._service.isLoading()[WorkflowSignalEvent.loadWorkflowEvent] ?? false);
  readonly loadSubject$ = toObservable(this.isLoaded);
  readonly isEdit = computed(() => isDefined(this._activatedRoute.snapshot.params['id']));
  readonly id = computed(() => this._activatedRoute.snapshot.params['id'] ?? '');

  constructor() {
    this.formGroup = this._fb.group({
      id: [this.id()],
      name: ['', Validators.required],
      startUrl: ['']
    });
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
        const { name, startUrl } = this._service.workflow()!;
        this.formGroup.patchValue({ name, startUrl });
      })
    ).subscribe();

    this._service.loadWorkflow(this.id());
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();

    this.isDirty.set(true);
    if (this.formGroup.invalid) {
      return;
    }

    const { id, name, startUrl } = this.formGroup.getRawValue();

    this._service.createOrUpdate({ id, name, startUrl });
    this._router.navigate(['', 'workflows']);
  }

}