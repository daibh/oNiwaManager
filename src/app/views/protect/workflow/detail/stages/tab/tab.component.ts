import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Tab, StageType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";

@Component({
  selector: 'onw-stage-tab',
  templateUrl: './tab.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule
  ]
})
export class TabComponent extends StateComponent<Tab> {

  @Input() set type(type: StageType.Switcher | StageType.NewTab | StageType.CloseTab) {
    this.formGroup.patchValue({ type });
  }

  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Switcher, Validators.required],
    name: ['', Validators.required],
    tabName: ['', Validators.required]
  });

  constructor() {
    super();
  }
}