import { DatePipe, NgIf } from "@angular/common";
import { Component, computed, inject, Signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router, RouterLinkWithHref, RouterOutlet } from "@angular/router";
import { PaginationComponent, TableColumnDirective, TableComponent } from "@share/components";
import { IPaginator } from "@share/models";
import { isDefined } from "@share/operators/common.operator";
import { tap } from "rxjs";
import { WorkflowService } from "./workflow.service";
import { WorkflowSignalEvent } from "./workflow.model";
import { IWorkflow } from "../protected.model";

@Component({
  selector: 'onw-workflow',
  templateUrl: './workflow.component.html',
  styleUrl: './workflow.component.scss',
  imports: [
    NgIf,
    RouterLinkWithHref,
    ReactiveFormsModule,
    TableComponent,
    TableColumnDirective,
    PaginationComponent,
    DatePipe,
    RouterOutlet
  ],
  providers: [WorkflowService]
})
export class WorkflowComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(WorkflowService);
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
    return this.isOutlet && !this._router.url.startsWith('/workflows/detail');
  }

  isLoading: Signal<boolean> = computed(() => this._service.isLoading()[WorkflowSignalEvent.loadWorkflowsEvent] ?? false);

  get data(): Signal<IPaginator<IWorkflow>> {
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

  editWorkflow($event: MouseEvent, workflowId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._router.navigate(['/', 'workflows', 'edit', workflowId]);
  }

  viewWorkflow($event: MouseEvent, workflowId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._router.navigate(['/', 'workflows', 'detail', workflowId]);
  }

  removeWorkflow($event: MouseEvent, workflowId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._service.removeWorkflow(workflowId);
  }
}