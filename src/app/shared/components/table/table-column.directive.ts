import { Directive, Input, TemplateRef, inject } from "@angular/core";

@Directive({
  selector: 'ng-template[tableColumn]',
  exportAs: 'tableColumn',
  standalone: true
})
export class TableColumnDirective {
  private readonly _template = inject(TemplateRef);
  private _name: string = '';
  private _align: 'start' | 'center' | 'end' = 'start';

  @Input('tableColumn') set name(column: string) {
    this._name = column;
  }

  @Input() set align(align: 'start' | 'center' | 'end') {
    this._align = align;
  }

  @Input() class: string[] = [];

  get name(): string {
    return this._name;
  }

  get align(): string {
    return this._align;
  }

  get template(): TemplateRef<unknown> {
    return this._template;
  }
}