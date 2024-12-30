import { Component, Signal, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NgIf } from "@angular/common";
import { AuthFacade } from "@core/facades";

@Component({
  selector: 'onw-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone: true,
  imports: [NgIf, ReactiveFormsModule]
})
export class LoginComponent {
  private readonly _authFacade = inject(AuthFacade);
  private readonly _isValidating = this._authFacade.isValidating;
  private readonly _formGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.minLength(4)]),
    password: new FormControl('', [Validators.required])
  });

  get formGroup(): FormGroup {
    return this._formGroup;
  }

  get isValidating(): Signal<boolean> {
    return this._isValidating;
  }

  get error(): Signal<string | undefined> {
    return this._authFacade.error;
  }

  get isError(): boolean {
    return !!this.error();
  }

  onSubmit(): void {
    this.formGroup.markAllAsTouched();

    if (this.formGroup.invalid) {
      return;
    }

    const credential = this.formGroup.getRawValue();
    this._authFacade.authenticate(credential);
  }
}