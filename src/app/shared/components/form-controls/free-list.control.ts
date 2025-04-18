import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { AbstractFormControl } from "@share/components";
import { NgFor, NgForOf } from "@angular/common";
import { isNullOrEmpty } from "@share/operators";
import { PopperDirective } from "@share/directives/propper.directive";

@Component({
  selector: 'onw-ctrl-free-list',
  template: `
    <div class="border">
      <div class="list-group list-group-form">
        <button class="list-group-item">
          <input class="form-control" [placeholder]="placeholder()" (keyup.enter)="onEnter($event)" />
        </button>
      </div>
      <div class="list-group list-group-flush">
        <div *ngFor="let option of value" class="list-group-item" >
          <span #trigger [nwPopper]="trigger" behavior="trigger" [modifiers]="modifiers" [target]="popover">{{option}}</span>
          <div #popover class="free-hint">
            <span class="popover-arrow" style="position: absolute; left: 0px; transform: translate(59px, 0px);"></span>
            <span>{{option}}</span>
          </div>
        </div>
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

      > span {
        display: inline-block;
        white-space: nowrap;
        overflow-x: hidden;
        text-overflow: ellipsis;
      }

      .free-hint {
        box-shadow: 0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05);
        padding: 8px;
        border-radius: 8px;
        background: #ffffff;
        background-clip: padding-box;
        display: block;
        max-width: 420px;
        word-wrap: break-word;
        word-break: break-all;

        &[data-popper-placement="bottom-end"]::after {
          content: "";
          position: absolute;
          width: 8px;
          height: 8px;
          top: 0;
          inset-inline: 0;
          margin: auto;
          border-radius: 0 0 2px 0;
          transform: translateY(-50%) rotate(-135deg);
          box-shadow: 0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05);
          z-index: 0;
          background: #fff;
        }
      }
    }

    .list-group-form {
      border-radius: 0;

      .list-group-item {
        padding-top: 0;
        padding-bottom: 0;
        border-width: 0;
        border-bottom-width: 1px;

        .form-control {
          box-shadow: none;
          padding-left: 0;
          border: none;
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
    ReactiveFormsModule,
    PopperDirective
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FreeListControl extends AbstractFormControl<string[]> {
  private readonly _cdr = inject(ChangeDetectorRef);
  readonly modifiers = [{ name: 'offset', options: { offset: [0, 8] } }];

  override writeValue(obj: string[]): void {
    super.writeValue(obj ?? []);
    this._cdr.markForCheck();
  }

  onEnter($event: Event): void {
    $event.preventDefault();
    $event.stopPropagation();

    const { value } = ($event.target as HTMLInputElement) ?? {};

    if (isNullOrEmpty(value) || this.value.includes(value))
      return;

    this.value.push(value);
    this.onChange(this.value);
    this.onTouched();
  }
}