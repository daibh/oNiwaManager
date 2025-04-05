import { Directive, inject, OnInit } from "@angular/core";
import { AbstractFormControl } from "@share/components";
import { FormBuilder, FormControlStatus, FormGroup } from "@angular/forms";
import { Subject, takeUntil } from "rxjs";
import { Stage } from "src/app/views/protect/protected.model";

@Directive()
export abstract class StateComponent<T extends Stage> extends AbstractFormControl<T> implements OnInit {
  protected readonly _destroy$ = new Subject<void>();
  protected readonly _fb = inject(FormBuilder);

  private readonly updateStatus: (status: FormControlStatus) => void;
  private readonly updateValue: (newValue: T) => void;

  protected abstract formGroup: FormGroup;

  protected get controlName(): string {
    return this.ngControl?.name as string ?? '';
  }

  constructor() {
    super();

    this.updateStatus = this._updateStatus.bind(this);
    this.updateValue = this._updateValue.bind(this);
  }

  ngOnInit(): void {
    this.updateStatus(this.formGroup.status);

    this.formGroup.statusChanges
      .pipe(takeUntil(this._destroy$))
      .subscribe(this.updateStatus);

    this.formGroup.valueChanges
      .pipe(takeUntil(this._destroy$))
      .subscribe(this.updateValue);
  }

  private _updateStatus(status: FormControlStatus): void {
    switch (status) {
      case 'VALID':
        this.setErrors(null);
        break;
      case 'INVALID':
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
    const value = { ...(this.value ?? {}), ...(newValue ?? {}) };
    this.onChange(value);
    this.onTouched();
  }

  override writeValue(obj: T): void {
    super.writeValue({ ... (this.value ?? {}), ... (obj ?? {}) });
    this.formGroup.patchValue(obj);
  }
}