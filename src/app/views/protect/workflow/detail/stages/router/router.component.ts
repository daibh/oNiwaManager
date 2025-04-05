import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { SimpleRouter, StageType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { WayoutControl } from "../way-out/way-out.control";

@Component({
  selector: 'onw-stage-router',
  templateUrl: './router.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    WayoutControl
  ]
})
export class RouterComponent extends StateComponent<SimpleRouter> {
  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Navigate, Validators.required],
    name: ['', Validators.required],
    switchDefinitions: [{}, Validators.required] // should be custom form control
  });

  constructor() {
    super();
  }

  override writeValue(obj: SimpleRouter): void {
    super.writeValue(obj);

    /**
     * switchDefinitions
     * {
     *    1: '$a == 1',
     *    2: '$a == 2',
     *    3: '$b == 3'
     * }
     * 
     * 1, 2, 3                      -> arrived node id
     * $a == 1, $a == 2, $b == 3    -> condition to meet arrived node
     */

    this.formGroup.patchValue({ ...this.value });
  }
}