import { Component, inject, input } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { AbstractFormControl, IOption } from "@share/components";
import { NgFor, NgForOf } from "@angular/common";

@Component({
  selector: 'onw-ctrl-segement',
  template: `
    <div [formGroup]="formGroup">
      <ng-template ngFor let-option [ngForOf]="options()">
        <input type="radio" class="btn-check" [formControlName]="controlName" [name]="controlName" [attr.id]="'segment-' + controlName + '-' + option.value" [value]="option.value" autocomplete="off" />
        <label class="btn btn-outline-secondary" [attr.for]="'segment-' + controlName + '-' + option.value">{{option.label}}</label>
      </ng-template>
    </div>
  `,
  styles: `
    .btn {
      --btn-padding-y: var(--segment-btn-padding-y, var(--bs-btn-padding-y));
      --btn-padding-x: var(--segment-btn-padding-x, var(--bs-btn-padding-x));
    }

    .btn-check {
      &+.btn {
        background-color: var(--bs-btn-bg);
        color: var(--bs-btn-color);
        border-bottom-width: var(--bs-border-width);
        padding: var(--btn-padding-y) calc(var(--btn-padding-x) + 0.75em);

        &:not(:first-of-type) {
          border-top-left-radius: 0;
          border-bottom-left-radius: 0;
          border-left-width: 0;
        }

        &:not(:last-of-type) {
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
        }
      }

      &:checked+.btn {
        background-color: var(--bs-btn-active-bg);
        color: var(--bs-btn-active-color);
        padding: var(--btn-padding-y) var(--btn-padding-x);

        &::before {
          content: '\\f272';
          font-family: bootstrap-icons !important;
          line-height: 1;
          -webkit-font-smoothing: antialiased;
          display: inline-block;
          vertical-align: -0.175em;
          margin-right: 0.25em;
        }
      }
    }
  `,
  imports: [
    NgFor,
    NgForOf,
    ReactiveFormsModule
  ]
})
export class SegmentControl extends AbstractFormControl<string> {
  private static IDENTITY: number = 0;
  private readonly _fb = inject(FormBuilder);
  readonly options = input<IOption<string>[]>([]);

  readonly controlName = `selection-${SegmentControl.IDENTITY}`;
  readonly formGroup: FormGroup = this._fb.group({
    [this.controlName]: []
  });

  constructor() {
    super();

    SegmentControl.IDENTITY += 1;
  }

  ngOnInit(): void {
    this.formGroup.get(this.controlName)?.valueChanges.subscribe((value) => {
      this.onChange(value);
      this.onTouched();
    });
  }

  override writeValue(obj: string): void {
    super.writeValue(obj);

    this.formGroup.patchValue({ [this.controlName]: obj });
    this.formGroup.updateValueAndValidity();
  }
}