import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Switcher, StageType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";

@Component({
  selector: 'onw-stage-switcher',
  templateUrl: './switcher.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule
  ]
})
export class SwitcherComponent extends StateComponent<Switcher> {
  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Switcher, Validators.required],
    name: ['', Validators.required],
    selector: ['', Validators.required]
  });

  constructor() {
    super();
  }
}