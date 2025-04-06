import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from "@angular/core";
import { AbstractFormControl } from "@share/components";

@Component({
  selector: 'onw-ctrl-toggle',
  template: `
    <div class="toggle-control-wrapper" [attr.data-state]="state" [class.disabled]="isDisabled">
      <span class="toggle-control-label">{{ label }}</span>
      <button type="button" role="switch" class="toggle-control-button" (click)="toggle($event)">
        <span class="toggle-control-button-roller"></span>
      </button>
    </div>
  `,
  styles: `
    :host {
      --toggle-label-font-size: .825rem;
      --toggle-label-font-weight: 400;
      --toggle-label-font-family: inherit;
      --toggle-label-line-height: 1rem;
      --toggle-label-padding: .25rem .75rem;
      --toggle-label-color-checked: 22, 162, 73;
      --toggle-label-color-unchecked: 239, 68, 68;
      --toggle-button-bg-checked: 22, 162, 73;
      --toggle-button-bg-unchecked: 226, 232, 240;
      --toggle-button-roller-bg-checked: 248, 250, 252;
      --toggle-button-roller-bg-unchecked: 248, 250, 252;
      --toggle-button-roller-inset: 0px;
      --toggle-button-roller-offset-width: 0px;
      --toggle-button-roller-offset-color: #fff;
      --toggle-button-roller-color: 59 130 246;
      --toggle-button-roller-offset-shadow: var(--toggle-button-roller-inset) 0 0 0 var(--toggle-button-roller-offset-width) var(--toggle-button-roller-offset-color);
      --toggle-button-roller-shadow: var(--toggle-button-roller-inset) 0 0 0 calc(0px + var(--toggle-button-roller-offset-width)) var(--toggle-button-roller-color);
      --toggle-button-roller-translate-x: 0px;
      --toggle-button-roller-translate-y: 0px;
      --toggle-button-roller-rotate: 0deg;
      --toggle-button-roller-skew-x: 0deg;
      --toggle-button-roller-skew-y: 0deg;
      --toggle-button-roller-scale-x: 1;
      --toggle-button-roller-scale-y: 1;
    }

    .toggle-control-wrapper {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: .5rem;
      
      .toggle-control-label {
        display: inline-flex;
        align-items: center;
        justify-content: flex-start;
        padding: var(--toggle-label-padding);
        border-radius: 9999px;
        transition-property: all;
        transition-timing-function: cubic-bezier(.4, 0, .2, 1);
        transition-duration: .15s;
        color: rgb(var(--toggle-label-color-unchecked));
        font-size: var(--toggle-label-font-size);
        line-height: var(--toggle-label-line-height);
        font-weight: var(--toggle-label-font-weight);
        font-family: var(--toggle-label-font-family);
        background-color: rgba(var(--toggle-label-color-unchecked), .1);
      }

      .toggle-control-button {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        border-radius: 9999px;
        width: 2.75rem;
        height: 1.5rem;
        padding: 0;
        margin: 0;
        border-radius: 9999px;
        cursor: pointer;
        transition: all .2s ease;
        transition-property: color,background-color,border-color,text-decoration-color,fill,stroke;
        transition-timing-function: cubic-bezier(.4, 0, .2, 1);
        transition-duration: .15s;
        background-color: rgb(var(--toggle-button-bg-unchecked));
        border: 2px solid transparent;
        
        .toggle-control-button-roller {
          display: block;
          width: 1.25rem;
          height: 1.25rem;
          border-radius: 9999px;
          background-color: rgb(var(--toggle-button-roller-bg-unchecked));
          transition-property: transform;
          transition-timing-function: cubic-bezier(.4, 0, .2, 1);
          transition-duration: .15s;
          box-shadow: var(--toggle-button-roller-offset-shadow), var(--toggle-button-roller-shadow), var(--toggle-button-roller-shadow, 0 0 #0000);
          transform: translate(var(--toggle-button-roller-translate-x), var(--toggle-button-roller-translate-y)) rotate(var(--toggle-button-roller-rotate)) skew(var(--toggle-button-roller-skew-x)) skewY(var(--toggle-button-roller-skew-y)) scaleX(var(--toggle-button-roller-scale-x)) scaleY(var(--toggle-button-roller-scale-y));
        }
      }

      &[data-state="checked"] {
        .toggle-control-label {
          color: rgb(var(--toggle-label-color-checked));
          background-color: rgba(var(--toggle-label-color-checked), .1);
        }

        .toggle-control-button {
          background-color: rgb(var(--toggle-button-bg-checked));

          .toggle-control-button-roller {
            --toggle-button-roller-translate-x: 1.25rem;

            transform: translateX(100%);
            background-color: rgb(var(--toggle-button-roller-bg-checked));
          }
        }
      }

      &.disabled {
        .toggle-control-button {
          cursor: not-allowed;

          .toggle-control-button-roller {
            background-color: rgba(var(--toggle-button-roller-bg-unchecked), .75);
          }
        }

        &[data-state="checked"] {
          .toggle-control-button {

            .toggle-control-button-roller {
              background-color: rgba(var(--toggle-button-roller-bg-checked), .75);
            }
          }
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToggleControl extends AbstractFormControl<boolean> {
  private readonly _cdr = inject(ChangeDetectorRef);

  get state(): string {
    return this.value ? 'checked' : 'unchecked';
  }

  get label(): string {
    return this.value ? 'Active' : 'Inactive';
  }

  override writeValue(obj: boolean): void {
    super.writeValue(obj);

    this._cdr.markForCheck();
  }

  toggle($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();

    if(this.isDisabled)
      return;

    this.value = !this.value;
    this.onChange(this.value);
    this.onTouched();

    this._cdr.markForCheck();
  }
}