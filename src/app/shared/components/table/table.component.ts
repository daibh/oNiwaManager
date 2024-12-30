import { NgFor, NgForOf, NgIf, NgTemplateOutlet } from "@angular/common";
import { Component, ContentChildren, Input, QueryList } from "@angular/core";
import { TableColumnDirective } from "./table-column.directive";

@Component({
  selector: 'onw-table',
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  standalone: true,
  imports: [
    NgIf,
    NgFor,
    NgForOf,
    NgTemplateOutlet
  ]
})
export class TableComponent {
  private _items: unknown[] = [];
  private _isLoading: boolean = true;
  private _recordsOnLoading: number = 5;

  @Input() set items(value: unknown[]) {
    this._items = value || [];
  }

  @Input() set isLoading(value: boolean) {
    this._isLoading = value;
  }

  @Input() set recordsOnLoading(value: number) {
    this._recordsOnLoading = value;
  }

  get items(): unknown[] {
    return this.isLoading ? Array.from({ length: this._recordsOnLoading }) : this._items;
  }

  get isLoading(): boolean {
    return this._isLoading;
  }

  @ContentChildren(TableColumnDirective) columns!: QueryList<TableColumnDirective>;
}