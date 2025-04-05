import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { StageType, Broadcast, BroadcastType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { IOption, SegmentControl } from "@share/components";

@Component({
  selector: 'onw-stage-broadcast',
  templateUrl: './broadcast.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    SegmentControl
  ]
})
export class BroadcastComponent extends StateComponent<Broadcast> {
  readonly broadcastOptions: IOption<string>[] = [
    { label: 'Once', value: BroadcastType.Dashboard },
    { label: 'Util', value: BroadcastType.Email },
    { label: 'Telegram', value: BroadcastType.Telegram }
  ];

  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Touch, Validators.required],
    name: ['', Validators.required],
    broadcastType: [BroadcastType.Dashboard, Validators.required],
    target: ['', Validators.required],
    template: ['', Validators.required],
    jobStorage: [{}, Validators.required],
  });

  constructor() {
    super();
  }

}