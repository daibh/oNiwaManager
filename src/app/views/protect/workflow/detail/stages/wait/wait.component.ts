import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { SelectorType, StageType, Wait, WaitType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { IOption, SegmentControl } from "@share/components";
import { requiredOnValidator } from "../validators/wait.validator";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { tap } from "rxjs";
import { SelectorControl } from "../selector/selector.control";

@Component({
  selector: 'onw-stage-wait',
  templateUrl: './wait.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    SegmentControl,
    SelectorControl
  ]
})
export class WaitComponent extends StateComponent<Wait> {
  readonly waitOptions: IOption<string>[] = [
    { label: 'Time', value: WaitType.SpecificTime },
    { label: 'Element', value: WaitType.LoadElement }
  ];

  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Wait, Validators.required],
    name: ['', Validators.required],
    waitType: [WaitType.SpecificTime, Validators.required],
    selector: [undefined, requiredOnValidator('waitType', WaitType.LoadElement)],
    waitTime: ['', requiredOnValidator('waitType', WaitType.SpecificTime)]
  });

  constructor() {
    super();

    this.formGroup.get('waitType')!.valueChanges.pipe(
      takeUntilDestroyed(),
      tap(() => this._updateValueAndValidity())
    ).subscribe();
  }

  private _updateValueAndValidity(): void {
    this.formGroup.get('selector')!.updateValueAndValidity();
    this.formGroup.get('waitTime')!.updateValueAndValidity();
  }
}