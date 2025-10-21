import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { StageType, Enter, SelectorType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { SelectorControl } from "../selector/selector.control";

@Component({
  selector: 'onw-stage-enter',
  templateUrl: './enter.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    SelectorControl
  ]
})
export class EnterComponent extends StateComponent<Enter> {
  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Enter, Validators.required],
    name: ['', Validators.required],
    selector: [undefined, Validators.required],
    text: ['', Validators.required],
    speed: [15, Validators.required]
  });

  constructor() {
    super();
  }
}