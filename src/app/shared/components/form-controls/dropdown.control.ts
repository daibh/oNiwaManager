import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, input } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { AbstractFormControl, IOption } from "@share/components";
import { NgFor, NgForOf } from "@angular/common";
import { PopperDirective } from "@share/directives/propper.directive";

@Component({
  selector: 'onw-ctrl-dropdown',
  template: `
    <div class="dropdown" [nwPopper]="trigger" [target]="popover" [modifiers]="modifiers">
      <button #trigger class="btn dropdown-toggle show" type="button">{{selectedText ?? placeholder()}}</button>
      <ul class="dropdown-menu" #popover>
        <li *ngFor="let option of options()">
          <button class="dropdown-item" [class.active]="compareWith()(option.value, value)" (click)="select(option)">{{option.label}}</button>
        </li>
      </ul>
    </div>
  `,
  imports: [
    NgFor,
    NgForOf,
    ReactiveFormsModule,
    PopperDirective
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DropdownControl<T> extends AbstractFormControl<T> {
  private readonly _cdr = inject(ChangeDetectorRef);
  readonly options = input<IOption<T>[]>([]);
  readonly compareWith = input<(first: T, second: T) => boolean>((first, second) => first === second);
  readonly modifiers = [{ name: 'offset', options: { offset: [0, 2] } }];

  get selectedText() {
    return this.options().find(_option => this.compareWith()(_option.value, this.value))?.label;
  }

  override writeValue(obj: T): void {
    super.writeValue(obj);
  }

  select(option: IOption<T>): void {
    this.value = option.value;
    this.onChange(option.value);
    this.onTouched();
    this._cdr.markForCheck();
  }
}