import { DatePipe, LowerCasePipe, NgIf } from "@angular/common";
import { Component, computed, inject, Signal } from "@angular/core";
import { takeUntilDestroyed, toObservable } from "@angular/core/rxjs-interop";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router, RouterLinkWithHref, RouterOutlet } from "@angular/router";
import { PaginationComponent, TableColumnDirective, TableComponent } from "@share/components";
import { IPaginator } from "@share/models";
import { isDefined } from "@share/operators/common.operator";
import { filter, tap } from "rxjs";
import { ClientService } from "./clients.service";
import { ClientEvent } from "./clients.model";
import { IClient } from "../protected.model";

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
    DatePipe,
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