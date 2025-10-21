
import { Component, computed, inject, input, output } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { tap } from 'rxjs';
import { SchedulerService } from './schedule.service';
import { ListControl, ToggleControl } from '@share/components';
import { IScheduler } from '../../protected.model';

@Component({
  selector: 'onw-client-schedule',
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.scss'],
  imports: [
    ReactiveFormsModule,
    ToggleControl,
    ListControl
  ],
  providers: [SchedulerService]
})
export class ScheduleComponent {
  private readonly _fb = inject(FormBuilder);
  private readonly _service = inject(SchedulerService);

  readonly clientId = input.required<string>();
  readonly deviceNameList = input.required<string[]>();

  readonly formGroup!: FormGroup;
  workflowOptions = computed(() => this._service.workflows().items.map(({ id, name }) => ({ label: name, value: id })));

  constructor() {
    this.formGroup = this._fb.group({
      name: ['', Validators.required],
      isEnabled: [true],
      clientId: ['', Validators.required],
      deviceNameList: [[]],
      workflowIdList: [[], Validators.required],
      type: ['Daily'], // or 'Hourly', 'EveryXHours', 'CustomTimes'
    });

    this.onTypeChanged();

    toObservable(this.clientId).pipe(
      takeUntilDestroyed(),
      tap(clientId => this.formGroup.patchValue({ clientId }))
    ).subscribe();

    toObservable(this.deviceNameList).pipe(
      takeUntilDestroyed(),
      tap(deviceNameList => this.formGroup.patchValue({ deviceNameList }))
    ).subscribe();

    this._service.loadWorkflows({});
  }

  onTypeChanged() {
    const type = this.formGroup.get('type')?.value;
    // Remove old specific fields
    ['timeOfDay', 'hours', 'intervalInHours', 'startFrom', 'runTimes'].forEach(field => {
      if (this.formGroup.contains(field)) this.formGroup.removeControl(field);
    });

    switch (type) {
      case 'Daily':
        this.formGroup.addControl('timeOfDay', this._fb.control('', Validators.required));
        break;
      case 'Hourly':
        this.formGroup.addControl('hours', this._fb.control([], Validators.required));
        break;
      case 'EveryXHours':
        this.formGroup.addControl('intervalInHours', this._fb.control(1, Validators.min(1)));
        this.formGroup.addControl('startFrom', this._fb.control('', Validators.required));
        break;
      case 'CustomTimes':
        this.formGroup.addControl('runTimes', this._fb.control([], Validators.required));
        break;
    }

    // Reset the form to ensure all validators are re-evaluated
    this.formGroup.updateValueAndValidity();
  }

  onSubmit() {
    if (this.formGroup.valid) {
      const scheduleData = {
        $type: this.formGroup.get('type')?.value,
        ...this.formGroup.getRawValue(),
      };

      this._service.createOrUpdate(scheduleData);
    }
  }
}