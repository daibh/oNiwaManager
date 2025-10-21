import { Component, inject } from "@angular/core";
import { FormBuilder, FormControlStatus, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ISelector, SelectorType } from "src/app/views/protect/protected.model";
import { AbstractFormControl, IOption, SegmentControl } from "@share/components";
import { isDefined } from "@share/operators";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { map } from "rxjs";

@Component({
  selector: 'onw-ctrl-selector',
  template: `
    <div class="row" [formGroup]="formGroup">
      <div class="col-3 align-content-center">Selector</div>
      <div class="col-9">
        <onw-ctrl-segement [options]="options" formControlName="type"></onw-ctrl-segement>
        <input class="form-control mt-2" formControlName="value" [placeholder]="placeholder() || 'Value'">
      </div>
    </div>
  `,
  styleUrl: 'selector.control.scss',
  imports: [
    ReactiveFormsModule,
    SegmentControl
  ]
})
export class SelectorControl<T extends ISelector> extends AbstractFormControl<T> {
  private readonly _fb = inject(FormBuilder);

  readonly options: IOption<string>[] = [
    { label: 'CssQuery', value: SelectorType.CssQuery },
    { label: 'XPath', value: SelectorType.XPath },
    { label: 'Text', value: SelectorType.Text }
  ];

  readonly formGroup: FormGroup = this._fb.group({
    type: [SelectorType.CssQuery, Validators.required],
    value: ['', Validators.required]
  });

  private readonly updateStatus: (status: FormControlStatus) => void;
  private readonly updateValue: (newValue: T) => void;

  constructor() {
    super();

    this.updateStatus = this._updateStatus.bind(this);
    this.updateValue = this._updateValue.bind(this);

    this.formGroup.statusChanges
      .pipe(takeUntilDestroyed())
      .subscribe(this.updateStatus);

    this.formGroup.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(this.updateValue);
  }

  private _updateStatus(status: FormControlStatus): void {
    switch (status) {
      case 'VALID':
        this.setErrors(null);
        break;
      case 'INVALID':
        if (this.validateValue({ value: undefined })?.hasOwnProperty('required'))
          this.setErrors({ invalid: true });
        break;
      case 'PENDING':
        this.markAsPending();
        break;
      case 'DISABLED':
        this.setDisabledState(true);
    }
  }

  private _updateValue(newValue: T): void {
    if (!isDefined(this.onChange) || newValue === this.value)
      return;

    this.onChange(newValue);
    this.onTouched();
  }

  override writeValue(obj: T): void {
    super.writeValue(obj);

    this.formGroup.patchValue(obj);
    this.formGroup.updateValueAndValidity();
  }
}