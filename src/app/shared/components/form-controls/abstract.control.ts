import { Directive, Input, Provider, forwardRef, inject, input } from "@angular/core";
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, NgControl, ValidationErrors, Validator } from "@angular/forms";
import { isDefined } from "../../operators/common.operator";

const CUSTOM_VALUE_ACCESSOR: Provider = {
  provide: NG_VALUE_ACCESSOR,
  useExisting: forwardRef(() => AbstractFormControl),
  multi: true
};

const CUSTOM_VALIDATOR: Provider = {
  provide: NG_VALIDATORS,
  useExisting: forwardRef(() => AbstractFormControl),
  multi: true
};

@Directive({
  standalone: true,
  providers: [CUSTOM_VALUE_ACCESSOR, CUSTOM_VALIDATOR]
})
export abstract class AbstractFormControl<T> implements ControlValueAccessor, Validator {
  private readonly _ngControl = inject(NgControl, { optional: true, self: true });
  private _value!: T;
  readonly placeholder = input<string>('');

  protected get ngControl(): NgControl | null {
    return this._ngControl;
  }

  get value(): T {
    return this._value;
  }

  @Input() set value(value: T) {
    this._value = value;
  }

  onChange!: (value: T) => void;
  onTouched!: () => void;

  isDisabled = false;

  constructor() {
    if (this._ngControl) {
      this._ngControl.valueAccessor = this;
    }
  }

  writeValue(obj: T): void {
    this.value = obj;
  }

  validate(control: AbstractControl<T, T>): ValidationErrors | null {
    if (isDefined(this._ngControl) && isDefined(this._ngControl.validator)) {
      return this._ngControl.validator(control);
    }

    return null;
  }

  registerOnChange(fn: (value: T) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean) {
    this.isDisabled = isDisabled;
  }

  protected setErrors(errors: ValidationErrors | null): void {
    if (this._ngControl) {
      this._ngControl.control?.setErrors(errors);
    }
  }

  protected markAsPending(): void {
    if (this._ngControl) {
      this._ngControl.control?.markAsPending();
    }
  }

}