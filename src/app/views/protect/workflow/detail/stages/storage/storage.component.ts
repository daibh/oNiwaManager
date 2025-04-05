import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { StageType, Store, StoreType } from "src/app/views/protect/protected.model";
import { StateComponent } from "../stage.component";
import { IOption, SegmentControl } from "@share/components";

@Component({
  selector: 'onw-stage-storage',
  templateUrl: './storage.component.html',
  styleUrls: ['../stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    SegmentControl
  ]
})
export class StorageComponent extends StateComponent<Store> {
  readonly storeOptions: IOption<string>[] = [
    { label: 'Text', value: StoreType.Text },
    { label: 'Image', value: StoreType.Image },
    { label: 'Video', value: StoreType.Video },
    { label: 'File', value: StoreType.File }
  ];

  formGroup: FormGroup = this._fb.group({
    id: ['', Validators.required],
    type: [StageType.Touch, Validators.required],
    name: ['', Validators.required],
    storeType: [StoreType.Text, Validators.required],
    destination: ['', Validators.required],
    sourceScript: ['', Validators.required],
  });

  constructor() {
    super();
  }

}