import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, inject, input, signal } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { AbstractFormControl, IOption } from "@share/components";
import { NgFor, NgForOf } from "@angular/common";
import { isDefined } from "@share/operators";

@Component({
  selector: 'onw-ctrl-list',
  template: `
    <div class="border">
      <div class="list-group list-group-search">
        <button class="list-group-item">
          <div class="form-control-search">
            <div class="input-group">
              <span class="input-group-text">
                <i class="bi bi-search"></i>
              </span>
              <input class="form-control" placeholder="Search..." (input)="term.set($any($event.target)?.value || '')" />
            </div>
          </div>
          <input class="form-check-input" type="checkbox" [checked]="isSelectedAll()" (change)="toggleAll()" />
        </button>
      </div>
      <div class="list-group list-group-flush">
        <button *ngFor="let option of filteredOptions()" class="list-group-item" (click)="select(option)">
          <span>{{option.label}}</span>
          <input class="form-check-input" type="checkbox" [checked]="isSelected(option)" />
        </button>
      </div>
    </div>
  `,
  styles: `
    :host {
      --nw-visible-item-count: 3;
      --nw-max-visible-item-count: 3;
    }

    .list-group-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .list-group-search {
      border-radius: 0;

      .list-group-item {
        padding-left: 0;
        padding-top: 0;
        padding-bottom: 0;
        border-width: 0;
        border-bottom-width: 1px;

        .form-control-search {
          --bs-border-width: 0;
          --bs-tertiary-bg: transparent;

          flex: 1;
          display: inline-flex;
          justify-content: flex-start;

          .form-control {
            box-shadow: none;
            padding-left: 0;
          }
        }
      }
    }

    .list-group-flush {
      min-height: calc((2.5rem + 1px) * var(--nw-visible-item-count) - 1px);
      max-height: calc((2.5rem + 1px) * var(--nw-max-visible-item-count) - 1px);
      overflow-y: auto;
    }
  `,
  imports: [
    NgFor,
    NgForOf,
    ReactiveFormsModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ListControl<T> extends AbstractFormControl<T[]> {
  private readonly _cdr = inject(ChangeDetectorRef);
  readonly options = input<IOption<T>[]>([]);
  readonly compareWith = input<(first: T, second: T) => boolean>((first, second) => first === second);
  readonly term = signal('');
  readonly filteredOptions = computed(() => this.options().filter(option => option.label.toLowerCase().includes(this.term().toLowerCase())));

  override writeValue(obj: T[]): void {
    super.writeValue(obj);
    this._cdr.markForCheck();
  }

  isSelectedAll(): boolean {
    return (this.value ?? []).length === this.options().length;
  }

  isSelected(option: IOption<T>): boolean {
    return (this.value ?? []).some(_option => this.compareWith()(_option, option.value));
  }

  toggleAll(): void {
    this.value = this.isSelectedAll() ? [] : this.options().map(option => option.value);
    this.onChange(this.value);
    this.onTouched();

    this._cdr.markForCheck();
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