import { Component, computed, inject, signal, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { BrowserService } from "../browser.service";
import { ToggleControl, ListControl, FreeListControl, ListSelectControl } from "@share/components";
import { toObservable } from "@angular/core/rxjs-interop";
import { isDefined } from "@share/operators";
import { BrowserSignalEvent } from "../browser.model";
import { Subject, takeUntil, tap } from "rxjs";
import { filter } from "rxjs";
@Component({
  selector: 'onw-edit-browser-profile',
  templateUrl: './edit-browser-profile.component.html',
  styleUrl: './edit-browser-profile.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    ToggleControl,
    ListControl,
    ListSelectControl,
    FreeListControl
  ],
  providers: []
})
export class EditBrowserProfileComponent implements OnInit {
  private readonly _service = inject(BrowserService);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _fb = inject(FormBuilder);
  private readonly _destroy$ = new Subject();
  private readonly _router = inject(Router);

  readonly formGroup!: FormGroup;
  readonly isDirty = signal(false);
  readonly isLoaded = computed(() => this._service.isLoading()[BrowserSignalEvent.loadProfileEvent] ?? false);
  readonly loadSubject$ = toObservable(this.isLoaded);
  readonly isEdit = computed(() => isDefined(this._activatedRoute.snapshot.params['id']));
  readonly id = computed(() => this._activatedRoute.snapshot.params['id'] ?? '');
  readonly extensionOptions = computed(() => this._service.extensions().map(x => ({ label: x.name, value: x.id })));
  readonly proxyOptions = computed(() => this._service.proxies().map(x => ({ label: `${x.host}:${x.port}`, value: x.id })));

  constructor() {
    this.formGroup = this._fb.group({
      id: [this.id()],
      name: ['', Validators.required],
      isMobile: [false],
      proxyId: [],
      extensionIdList: [],
      arguments: []
    });

    this._service.loadExtensions();
    this._service.loadProxies();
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
        console.log('----------', this._service.profile());
        this.formGroup.patchValue(this._service.profile()!);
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
    this._router.navigate(['/', 'management'], { queryParams: { section: 1 } });
  }

}