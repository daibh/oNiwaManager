import { Directive, Input, forwardRef, inject } from "@angular/core";
import { AbstractControl, ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR, NgControl, ValidationErrors, Validator } from "@angular/forms";
import { isDefined } from "../../operators/common.operator";

@Directive({
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AbstractControlComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => AbstractControlComponent),
      multi: true
    }
  ]
})
export class AbstractControlComponent<T> implements ControlValueAccessor, Validator {
  private readonly _ngControl = inject(NgControl, { optional: true, self: true });
  private _value!: T;
  private _placeholder!: string;

  get value(): T {
    return this._value;
  }

  get placeholder(): string {
    return this._placeholder;
  }

  @Input() set value(value: T) {
    this._value = value;
  }

  @Input() set placeholder(value: string) {
    this._placeholder = value;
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

}