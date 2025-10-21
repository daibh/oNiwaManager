import { Component, computed, inject, signal, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { ProxyService } from "../proxy.service";
import { IOption, SegmentControl } from "@share/components";
import { toObservable } from "@angular/core/rxjs-interop";
import { isDefined } from "@share/operators";
import { ProxySignalEvent } from "../proxy.model";
import { Subject, takeUntil, tap } from "rxjs";
import { filter } from "rxjs";
import { ProxyType } from "../../../protected.model";
@Component({
  selector: 'onw-edit-proxy',
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    SegmentControl
  ],
  providers: []
})
export class EditComponent implements OnInit {
  private readonly _service = inject(ProxyService);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _fb = inject(FormBuilder);
  private readonly _destroy$ = new Subject();
  private readonly _router = inject(Router);

  readonly options: IOption<string>[] = [
    { label: 'Http', value: ProxyType.Http },
    { label: 'Socks5', value: ProxyType.Socks5 }
  ];
  readonly formGroup!: FormGroup;
  readonly isDirty = signal(false);
  readonly isLoaded = computed(() => this._service.isLoading()[ProxySignalEvent.loadProxyEvent] ?? false);
  readonly loadSubject$ = toObservable(this.isLoaded);
  readonly isEdit = computed(() => isDefined(this._activatedRoute.snapshot.params['id']));
  readonly id = computed(() => this._activatedRoute.snapshot.params['id'] ?? '');

  constructor() {
    this.formGroup = this._fb.group({
      id: [this.id()],
      type: [ProxyType.Http, Validators.required],
      host: ['', Validators.required],
      port: [0, Validators.required],
      userName: [''],
      password: ['']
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
        this.formGroup.patchValue(this._service.proxy()!);
      })
    ).subscribe();

    this._service.loadBrowserProfile(this.id());
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();
    this.isDirty.set(true);

    if (this.formGroup.invalid) {
      return;
    }

    const data = this.formGroup.getRawValue();

    console.log(data);
    this._service.createOrUpdateProfile(data);
    this._router.navigate(['/', 'management'], { queryParams: { section: 2 } });
  }

}