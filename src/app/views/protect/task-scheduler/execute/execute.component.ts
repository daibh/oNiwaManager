import { Component, computed, inject, OnInit, signal } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { TaskSchedulerService } from "../task-scheduler.service";
import { ProtectedService } from "../../protected.service";
import { IOption, ListControl } from "@share/components";
@Component({
  selector: 'onw-task-scheduler-execute',
  templateUrl: './execute.component.html',
  styleUrl: './execute.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    ListControl
  ],
  providers: []
})
export class ExecuteComponent implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _protectedService = inject(ProtectedService);
  private readonly _service = inject(TaskSchedulerService);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _router = inject(Router);

  readonly formGroup!: FormGroup;

  readonly isDirty = signal(false);
  readonly id = computed(() => this._activatedRoute.snapshot.params['id']);
  readonly clientOptions = computed<IOption<string>[]>(() => {
    const clients = this._protectedService.client();
    return Object.keys(clients).map(key => ({ value: key, label: clients[key].name }));
  });

  constructor() {
    this.formGroup = this._fb.group({
      id: [this.id(), Validators.required],
      clientIdList: [[], Validators.required],
    });
  }

  ngOnInit(): void {
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();

    this.isDirty.set(true);
    if (this.formGroup.invalid) {
      return;
    }

    const { id, clientIdList } = this.formGroup.value;

    if (clientIdList.length === 0) {
      return;
    }

    this._service.executeSchedule(id, clientIdList);

    this._router.navigate(['', 'task-schedulers']);
  }

}