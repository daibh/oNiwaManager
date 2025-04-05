import { Component, inject, signal } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { ExtensionService } from "../extension.service";

@Component({
  selector: 'onw-edit-extension',
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  providers: []
})
export class EditComponent {
  private readonly _service = inject(ExtensionService);
  private readonly _fb = inject(FormBuilder);
  private readonly _router = inject(Router);

  readonly formGroup!: FormGroup;
  isDirty = signal(false);

  constructor() {
    this.formGroup = this._fb.group({
      id: [''],
      name: ['', Validators.required],
      identity: ['', Validators.required]
    });
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();
    this.isDirty.set(true);

    if (this.formGroup.invalid) {
      return;
    }

    const data = this.formGroup.getRawValue();

    console.log(data);
    this._service.createExtension(data);
    this._router.navigate(['/', 'management'], { queryParams: { section: 2 } });
  }
}