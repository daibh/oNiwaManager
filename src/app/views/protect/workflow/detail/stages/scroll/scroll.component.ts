import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { StageType, Scroll, ScrollType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { IOption, SegmentControl } from "@share/components";
import { requiredOnValidator } from "../validators/wait.validator";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { tap } from "rxjs";
import { SelectorControl } from "../selector/selector.control";

@Component({
  selector: 'onw-stage-scroll',
  templateUrl: './scroll.component.html',
  styleUrls: ['../stage.component.scss'],
  styles: `
    :host {
      --segment-btn-padding-x: 0.5rem;
    }
  `,
  imports: [
    ReactiveFormsModule,
    SegmentControl,
    SelectorControl
  ]
})
export class ScrollComponent extends StateComponent<Scroll> {
  readonly scrollOptions: IOption<string>[] = [
    { label: 'Viewport', value: ScrollType.DeltaFromViewport },
    { label: 'Screen', value: ScrollType.DeltaFromCurrent },
    { label: 'Element', value: ScrollType.ToElement }
  ];

  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Touch, Validators.required],
    name: ['', Validators.required],
    scrollType: [ScrollType.DeltaFromCurrent, Validators.required],
    scrollX: [0, requiredOnValidator('scrollType', [ScrollType.DeltaFromViewport, ScrollType.DeltaFromCurrent])],
    scrollY: [100, requiredOnValidator('scrollType', [ScrollType.DeltaFromViewport, ScrollType.DeltaFromCurrent])],
    selector: [undefined, requiredOnValidator('scrollType', [ScrollType.DeltaFromCurrent, ScrollType.ToElement])],
  });

  constructor() {
    super();

    this.formGroup.get('scrollType')!.valueChanges.pipe(
      takeUntilDestroyed(),
      tap(() => this._updateValueAndValidity())
    ).subscribe();
  }

  private _updateValueAndValidity(): void {
    this.formGroup.get('scrollX')!.updateValueAndValidity();
    this.formGroup.get('scrollY')!.updateValueAndValidity();
    this.formGroup.get('selector')!.updateValueAndValidity();
  }
}