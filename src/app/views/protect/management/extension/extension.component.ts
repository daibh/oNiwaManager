import { Component, computed, inject, OnInit, signal, Signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { isDefined } from "src/app/shared/operators/common.operator";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { tap } from "rxjs";
import { DatePipe, NgIf } from "@angular/common";
import { TableColumnDirective, TableComponent } from "src/app/shared/components/table";
import { ExtensionService } from "./extension.service";
import { IPaginator } from "@share/models";
import { ExtensionSignalEvent } from "./extension.model";
import { PaginationComponent } from "@share/components";
import { IExtension } from "../../protected.model";

@Component({
  selector: 'onw-extension',
  templateUrl: './extension.component.html',
  styleUrl: './extension.component.scss',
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
export class ExtensionComponent implements OnInit {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(ExtensionService);

  readonly formGroup: FormGroup = new FormGroup({
    term: new FormControl(),
    category: new FormControl('*')
  });
  
  readonly isLoadingExtension: Signal<boolean> = computed(() => this._service.isLoading()[ExtensionSignalEvent.loadPartialExtensionsEvent] ?? false);

  get isShowOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  get extensionData(): Signal<IPaginator<IExtension>> {
    return this._service.extensionData;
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
    this._service.loadExtensions({ page: this.page, pageSize: this.size });
  }

  onPageChanged($event: number): void {
    this.page = $event;
    this._loadData();
  }
}