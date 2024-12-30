import { Component, inject, OnInit, Signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { FormControl, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { isDefined } from "src/app/shared/operators/common.operator";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { tap } from "rxjs";
import { DatePipe } from "@angular/common";
import { TableColumnDirective, TableComponent } from "src/app/shared/components/table";
import { UserService } from "./user.service";
import { IPaginator } from "@share/models";
import { IUser } from "./user.model";
import { PaginationComponent } from "@share/components";

@Component({
  selector: 'onw-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    TableComponent,
    TableColumnDirective,
    PaginationComponent,
    DatePipe,
  ],
  providers: []
})
export class UserComponent implements OnInit {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _service = inject(UserService);

  readonly formGroup: FormGroup = new FormGroup({
    term: new FormControl(),
    category: new FormControl('*')
  });

  get isShowOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  get isLoading(): Signal<boolean> {
    return this._service.isLoading;
  }

  get data(): Signal<IPaginator<IUser>> {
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
    this.formGroup.patchValue({ term: ''});
  }

  private _loadData(): void {
    this._service.loadUsers({ page: this.page, pageSize: this.size });
  }

  onPageChanged($event: number): void {
    this.page = $event;
    this._loadData();
  }

}