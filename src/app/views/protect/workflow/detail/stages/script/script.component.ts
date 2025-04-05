import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Script, StageType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { EditorControl } from "@share/components/form-controls/editor.control";

@Component({
  selector: 'onw-stage-script',
  templateUrl: './script.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    EditorControl
  ]
})
export class ScriptComponent extends StateComponent<Script> {
  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Script, Validators.required],
    name: ['', Validators.required],
    javaScript: ['', Validators.required]
  });

  constructor() {
    super();
  }
}