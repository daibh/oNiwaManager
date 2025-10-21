import { Component, computed, inject, OnInit, Signal } from "@angular/core";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { isDefined } from "src/app/shared/operators/common.operator";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { tap } from "rxjs";
import { DatePipe } from "@angular/common";
import { TableColumnDirective, TableComponent } from "src/app/shared/components/table";
import { ProxyService } from "./proxy.service";
import { IPaginator } from "@share/models";
import { ProxySignalEvent } from "./proxy.model";
import { PaginationComponent } from "@share/components";
import { IProxy } from "../../protected.model";

@Component({
  selector: 'onw-proxy',
  templateUrl: './proxy.component.html',
  styleUrl: './proxy.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    TableComponent,
    TableColumnDirective,
    PaginationComponent,
    DatePipe
  ],
  providers: []
})
export class ProxyComponent implements OnInit {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(ProxyService);
  private readonly _router = inject(Router);

  readonly formGroup: FormGroup = new FormGroup({
    term: new FormControl(),
    category: new FormControl('*')
  });
  
  readonly isLoading: Signal<boolean> = computed(() => this._service.isLoading()[ProxySignalEvent.loadPartialProxiesEvent] ?? false);

  get isShowOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  get data(): Signal<IPaginator<IProxy>> {
    return this._service.profileData;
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
    this._service.loadBrowserProfiles({ orderBy: 'Name', direction: 'asc', page: this.page, pageSize: this.size });
  }

  edit($event: MouseEvent, id: string): void {
    $event.preventDefault();
    $event.stopPropagation();
    
    this._router.navigate(['/', 'management', 'edit-proxy', id]);
  }

  onPageChanged($event: number): void {
    this.page = $event;
    this._loadData();
  }
}