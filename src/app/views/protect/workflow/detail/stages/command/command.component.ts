import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { StageType, Command, CommandKey, SelectorType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { enumToOptions, IOption, MatrixControl } from "@share/components";
import { SelectorControl } from "../selector/selector.control";

@Component({
  selector: 'onw-stage-command',
  templateUrl: './command.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    MatrixControl,
    SelectorControl
  ]
})
export class CommandComponent extends StateComponent<Command> {
  readonly matrixOptions: IOption<number>[] = enumToOptions(CommandKey);
  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Command, Validators.required],
    name: ['', Validators.required],
    selector: [],
    keys: [[], Validators.required],
    speed: [1, Validators.required]
  });

  constructor() {
    super();
  }
}