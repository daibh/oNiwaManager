import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, input } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { AbstractFormControl, IOption } from "@share/components";
import { NgFor, NgForOf } from "@angular/common";
import { isDefined } from "@share/operators";

@Component({
  selector: 'onw-ctrl-matrix',
  template: `
    <div class="matrix-container">
      <div class="matrix-pad">
        <button class="btn text-decoration-none cell" [class.active]="isSelected(option)" (click)="select(option)" *ngFor="let option of options()">
          <span>{{option.label}}</span>
          @if(isSelected(option)) {
            <span class="cell-badge">
              {{selectedIndex(option) + 1}}
            </span>
          }
        </button>
      </div>
    </div>
  `,
  styles: `
    :host {
      --columns: var(--matrix-columns, 4);
      --color: var(--matrix-color, var(--bs-body-color));
      --active-color: var(--matrix-active-color, var(--bs-red));
    }

    .matrix-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .matrix-pad {
      display: grid;
      grid-template-columns: repeat(var(--columns), 1fr);
      gap: 1px;
      width: 100%;
    }

    .cell {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      background-color: #f8f9fa;
      text-align: center;
      padding: 0.375rem;
      color: var(--color);
      border-color: var(--color);
      position: relative;

      .cell-badge {
        position: absolute;
        top: 0;
        left: 100%;
        z-index: 1;
        transform: translate(-50%, -50%);
        border-radius: 50%;
        color: #fff;
        font-size: 12px;
        padding: 2px 8px;
        background-color: rgba(220, 53, 69, 1);
        border: var(--bs-border-width) var(--bs-border-style) rgba(248, 249, 250, 1);
      }

      &.active {
        color: var(--active-color);
        border-color: var(--active-color);
      }
    }
  `,
  imports: [
    NgFor,
    NgForOf,
    ReactiveFormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MatrixControl<T> extends AbstractFormControl<T[]> {
  private readonly _cdr = inject(ChangeDetectorRef);
  readonly options = input<IOption<T>[]>([]);
  readonly compareWith = input<(first: T, second: T) => boolean>((first, second) => first === second);

  get selected(): string {
    return this.value.join(', ');
  }

  override writeValue(obj: T[]): void {
    super.writeValue(obj);
    this._cdr.markForCheck();
  }

  selectedIndex(option: IOption<T>): number {
    return this.value.findIndex(_option => this.compareWith()(_option, option.value));
  }

  isSelected(option: IOption<T>): boolean {
    return (this.value ?? []).some(_option => this.compareWith()(_option, option.value));
  }

  select(option: IOption<T>): void {
    this._makeAvaiable();
    this._toggleOption(option);
    this.onChange(this.value);
    this.onTouched();

    this._cdr.markForCheck();
  }

  private _makeAvaiable(): void {
    this.value = isDefined(this.value) ? this.value : [];
  }

  private _toggleOption(option: IOption<T>): void {
    const selected = this.isSelected(option);

    if(!selected) {
      this.value.push(option.value);
      return;
    }

    const index = this.value.findIndex(_option => this.compareWith()(_option, option.value));
    this.value.splice(index, 1);
  }
}