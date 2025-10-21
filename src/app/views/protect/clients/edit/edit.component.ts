import { Component, computed, inject, OnInit, signal } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { toObservable } from "@angular/core/rxjs-interop";
import { filter, Subject, takeUntil, tap } from "rxjs";
import { ClientService } from "../clients.service";
import { DropdownControl } from "@share/components";
import { UserSignalEvent } from "../../management/user/user.model";

@Component({
  selector: 'onw-client-edit',
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    DropdownControl
  ],
  providers: []
})
export class EditComponent implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _service = inject(ClientService);
  private readonly _router = inject(Router);
  private readonly _destroy$ = new Subject();

  readonly formGroup!: FormGroup;

  readonly isDirty = signal(false);
  readonly isLoaded = computed(() => this._service.isLoading()[UserSignalEvent.loadUsersEvent] ?? false);
  readonly loadSubject$ = toObservable(this.isLoaded);
  readonly userOptions = computed(() => this._service.users().items.map((x) => ({ label: x.name, value: x.id })));

  constructor() {
    this.formGroup = this._fb.group({
      name: ['', Validators.required],
      macAddress: ['', Validators.required],
      userId: ['', Validators.required]
    });

    this._service.loadUsers({});
  }

  ngOnInit(): void {
    this.loadSubject$.pipe(
      takeUntil(this._destroy$),
      filter(_ => _),
      tap(() => {
        this.formGroup.patchValue({ userId: this.userOptions()[0]?.value });
      })
    ).subscribe();
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();

    this.isDirty.set(true);
    if (this.formGroup.invalid) {
      return;
    }

    const { name, macAddress, userId } = this.formGroup.getRawValue();

    this._service.createOrUpdate({ name, address: macAddress, ownerId: userId });
    this._router.navigate(['', 'clients']);
  }

}