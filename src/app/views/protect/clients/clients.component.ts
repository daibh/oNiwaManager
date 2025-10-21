import { DatePipe, NgIf } from "@angular/common";
import { Component, computed, inject, Signal } from "@angular/core";
import { takeUntilDestroyed, toObservable } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLinkWithHref, RouterOutlet } from "@angular/router";
import { PaginationComponent, TableColumnDirective, TableComponent } from "@share/components";
import { IPaginator } from "@share/models";
import { isDefined } from "@share/operators/common.operator";
import { filter, tap } from "rxjs";
import { ClientService } from "./clients.service";
import { ClientEvent } from "./clients.model";
import { IClient } from "../protected.model";
import { ModalComponent } from "@share/components/modal/modal.component";

@Component({
  selector: 'onw-clients',
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
  imports: [
    NgIf,
    RouterLinkWithHref,
    ReactiveFormsModule,
    TableComponent,
    TableColumnDirective,
    PaginationComponent,
    ModalComponent,
    RouterOutlet
  ],
  providers: [ClientService]
})
export class ClientsComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(ClientService);
  private readonly _router = inject(Router);

  readonly formGroup: FormGroup = new FormGroup({
    term: new FormControl(),
    category: new FormControl('*')
  });

  readonly configFormGroup: FormGroup = new FormGroup({
    name: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    ownerId: new FormControl('', Validators.required),
    appLocation: new FormControl('', Validators.required),
    appDataLocation: new FormControl('', Validators.required),
    driverAppPath: new FormControl('', Validators.required),
    browserAppPath: new FormControl('', Validators.required)
  });

  get isOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  get isOffCanvas(): boolean {
    return this.isOutlet && !this.isModal;
  }

  get isModal(): boolean {
    return this.isOutlet && !this._router.url.startsWith('/clients/terminal');
  }

  isLoading: Signal<boolean> = computed(() => this._service.isLoading()[ClientEvent.loadClientsEvent] ?? false);
  isRequested: Signal<boolean> = computed(() => this._service.isLoading()[ClientEvent.requestClientActivationTokenEvent] ?? false);
  requestedSubject$ = toObservable(this.isRequested);
  showConfigModal = false;

  get data(): Signal<IPaginator<IClient>> {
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

    this.requestedSubject$.pipe(
      takeUntilDestroyed(),
      filter(_ => _),
      tap(() => {
        window.alert('Activation token already copied to your clipboard. Ctrl + V to paste it.');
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

  openConfigure($event: MouseEvent, item: IClient): void {
    $event.preventDefault();
    $event.stopPropagation();
    console.log('Configure', item);
    this.configFormGroup.patchValue({ ...item });
    this.showConfigModal = true;
  }

  onSaveConfig(): void {
    if( this.configFormGroup.invalid) {
      console.log('Invalid form', this.configFormGroup.errors);
      return;
    }

    const data = this.configFormGroup.getRawValue();
    console.log('Config data', data, this.configFormGroup.value);
    this._service.configureDriver(data);

    this.configFormGroup.reset();
    this.showConfigModal = false;
  }

  onCancel(): void {
    this.configFormGroup.reset();
  }

  openTerminal($event: MouseEvent, itemId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._router.navigate(['terminal', itemId], { relativeTo: this._activatedRoute });
  }

  requestAccessToken($event: MouseEvent, itemId: string): void {
    $event.preventDefault();
    $event.stopPropagation();

    this._service.requestAccessToken(itemId);
  }

  onPageChanged($event: number): void {
    this.page = $event;
    this._loadData();
  }
}