import { ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, effect, inject, input, signal } from "@angular/core";
import { FormBuilder, FormControlStatus, ReactiveFormsModule, Validators } from "@angular/forms";
import { AbstractFormControl } from "@share/components";
import { KeyValuePipe } from "@angular/common";
import { IConnection } from "src/app/views/protect/protected.model";
import { isDefined, isNullOrEmpty } from "@share/operators";
import { ReplacePipe } from "@share/pipes/replace.pipe";
import { EditorControl } from "@share/components/form-controls/editor.control";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { map } from "rxjs";

@Component({
  selector: 'onw-ctrl-wayout',
  template: `
    <h6>Way out</h6>
    <samp>The computation script returns a boolean value to determine whether the output lane reaches the passport or not.</samp>
    <span class="d-block mt-1"></span>
    <hr />
    <div class="d-flex" [formGroup]="formGroup">
      <div class="nav nav-pills flex-column" orientation="vertical" role="tablist">
        @for (item of outputs() | keyvalue; track item.key) {
          <button type="button" class="nav-link nav-item" [class.active]="isSelected(item.key)" role="tab" (click)="selected.set(item.key)">
            <span>{{item.key | replace: 'output_': 'Output '}} </span>
          </button>
        }
      </div>
      <div class="vr"></div>
      <div class="tab-content ms-3 w-100">
        @for (item of outputs() | keyvalue; track item.key) {
          <div class="mb-2" [hidden]="!isSelected(item.key)">
            <samp>For example, the following script returns <code>true</code> if the condition is met, otherwise <code>false</code>.</samp>
            <span class="d-block mt-1"></span>
            <samp>For example, <code>return $a == 1;</code></samp>
            <span class="d-block mt-1"></span>
            @if (!fixed()) {
              <samp>In case, no script is defined. The Output is consider same with <code>return true;</code></samp>
              <span class="d-block mt-1"></span>
            }
            <onw-ctrl-editor [formControlName]="item.key"></onw-ctrl-editor>
            <span class="d-block mt-1"></span>
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .nav-pills {
      --bs-nav-pills-border-radius: 0;
      --bs-nav-link-color: var(--bs-offcanvas-color);
      --bs-nav-link-hover-color: #0d6efd;
      --bs-nav-pills-link-active-color: #0d6efd;
      --bs-nav-pills-link-active-bg: #fff;
      .nav-link {
        white-space: nowrap;

        & + .nav-link {
          border-top: 1px solid #cdcdcd;
        }
      }
    }

    .target {
      display: flex;
      div {
        display: flex;
        align-items: center;

        & + div {
          justify-content: flex-start;
          align-items: flex-start;
          width: calc(100% - 1px);
          padding: 0 0.5rem;
        }
      }
    }
  `,
  imports: [
    ReactiveFormsModule,
    EditorControl,
    KeyValuePipe,
    ReplacePipe
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WayoutControl<T extends {}> extends AbstractFormControl<T> {
  private readonly _fb = inject(FormBuilder);
  private readonly _cdr = inject(ChangeDetectorRef);

  readonly selected = signal<string>('');
  readonly hasSelected = computed(() => !isNullOrEmpty(this.selected()));

  readonly outputs = input.required<Record<string, IConnection[]>>();
  readonly fixed = input<boolean>();

  readonly formGroup = this._fb.group({});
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
      .pipe(
        takeUntilDestroyed(),
        map(value => (value ?? {}) as T)
      )
      .subscribe(this.updateValue);

    effect(() => {
      if (isDefined(this.outputs()) && isNullOrEmpty(this.selected())) {
        this.selected.set(Object.keys(this.outputs())[0]);
      }

      if (isDefined(this.outputs())) {
        const lanes = Object.keys(this.outputs());
        const controls = Object.keys(this.formGroup.value ?? {});

        controls.filter(control => !lanes.includes(control)).forEach(
          control => this.formGroup.removeControl(control)
        );

        lanes.filter(lane => !controls.includes(lane)).forEach(
          lane => this.formGroup.addControl(lane, this._fb.control('', [this.fixed() ? Validators.required : Validators.nullValidator]))
        );

        this.formGroup.updateValueAndValidity();
      }

      this._cdr.markForCheck();
    });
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
    if (!isDefined(this.onChange) || newValue === this.value)
      return;
    
    const value = { ...(this.value ?? {}), ...(newValue ?? {}) };
    this.onChange(value);
    this.onTouched();
  }

  override writeValue(obj: T): void {
    super.writeValue(obj);

    const lanes = Object.keys(obj ?? {});
    const controls = Object.keys(this.formGroup.value ?? {});

    controls.filter(control => !lanes.includes(control)).forEach(
      control => this.formGroup.removeControl(control)
    );

    lanes.filter(lane => !controls.includes(lane)).forEach(
      lane => this.formGroup.addControl(lane, this._fb.control('', [this.fixed() ? Validators.required : Validators.nullValidator]))
    );

    this.formGroup.patchValue({ ...obj });
    this.formGroup.updateValueAndValidity();
  }

  isSelected(key: string): boolean {
    return !isNullOrEmpty(this.selected()) && this.selected() === key;
  }
}