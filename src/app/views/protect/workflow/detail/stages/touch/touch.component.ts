import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { SelectorType, StageType, Touch, TouchType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { IOption, SegmentControl } from "@share/components";
import { requiredOnValidator } from "../validators/wait.validator";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { tap } from "rxjs";
import { SelectorControl } from "../selector/selector.control";

@Component({
  selector: 'onw-stage-touch',
  templateUrl: './touch.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    SegmentControl,
    SelectorControl
  ]
})
export class TouchComponent extends StateComponent<Touch> {
  readonly touchOptions: IOption<string>[] = [
    { label: 'Once', value: TouchType.Once },
    { label: 'Util', value: TouchType.Util }
  ];

  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Touch, Validators.required],
    name: ['', Validators.required],
    touchType: [TouchType.Once, Validators.required],
    selector: [undefined, Validators.required],
    evalsScript: ['', requiredOnValidator('touchType', TouchType.Util)]
  });

  constructor() {
    super();

    this.formGroup.get('touchType')!.valueChanges.pipe(
      takeUntilDestroyed(),
      tap(() => this._updateValueAndValidity())
    ).subscribe();
  }

  private _updateValueAndValidity(): void {
    this.formGroup.get('evalsScript')!.updateValueAndValidity();
  }
}