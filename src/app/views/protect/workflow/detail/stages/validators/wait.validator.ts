import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { isNullOrEmpty } from '@share/operators';

export function requiredOnValidator<T>(ctrlName: string, ctrlValue: T | T[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {

    if (!isNullOrEmpty(control?.value))
      return null;

    const values = Array.isArray(ctrlValue) ? ctrlValue : [ctrlValue];
    return values.includes(control.parent?.get(ctrlName)?.value) ? { required: true } : null;
  };
}
