import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Navigate, StageType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";

@Component({
  selector: 'onw-stage-navigate',
  templateUrl: './navigate.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule
  ]
})
export class NavigateComponent extends StateComponent<Navigate> {
  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Navigate, Validators.required],
    name: ['', Validators.required],
    endpoint: ['', Validators.required]
  });

  constructor() {
    super();
  }
}