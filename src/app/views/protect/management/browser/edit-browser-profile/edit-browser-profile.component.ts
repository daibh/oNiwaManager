import { Component, inject, signal } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { BrowserService } from "../browser.service";

@Component({
  selector: 'onw-edit-browser-profile',
  templateUrl: './edit-browser-profile.component.html',
  styleUrl: './edit-browser-profile.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule
  ],
  providers: []
})
export class EditBrowserProfileComponent {
  private readonly _service = inject(BrowserService);
  private readonly _fb = inject(FormBuilder);

  readonly formGroup!: FormGroup;
  isDirty = signal(false);

  constructor() {
    this.formGroup = this._fb.group({
      id: [''],
      name: ['', Validators.required],
      userDataPath: ['', Validators.required],
      proxyId: []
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
    this._service.createBrowserProfile(data);
  }

}