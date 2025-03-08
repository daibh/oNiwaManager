import { Component, computed, EventEmitter, inject, Output } from "@angular/core";
import { AbstractControlComponent } from "@share/components";
import { Stage } from "../../../tour.model";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { NgTemplateOutlet } from "@angular/common";
import { MakeComponent } from "../controls";
import { valueOfObject } from "@share/operators";
import { placeholders } from "../controls/make/make.const";

@Component({
  selector: 'onw-stage',
  templateUrl: './stage.component.html',
  styleUrls: ['./stage.component.scss'],
  imports: [
    ReactiveFormsModule,
    NgTemplateOutlet,
    MakeComponent
  ]
})
export class StageComponent<T extends Stage> extends AbstractControlComponent<T> {
  private readonly _fb = inject(FormBuilder);

  readonly stageTypes = [
    { value: 'Navigate', label: 'Chuyển trang' },
    { value: 'Jump', label: 'Chuyển bối cảnh' },
    { value: 'Wait', label: 'Chờ tải' },
    { value: 'Touch', label: 'Nhấn chọn' },
    { value: 'Focus', label: 'Đặt tiêu điểm' },
    { value: 'Input', label: 'Nhập nội dung' },
    { value: 'Scroll', label: 'Cuộn trang' },
    { value: 'Extract', label: 'Trích xuât' },
    { value: 'Make', label: 'Kiến tạo' },
    { value: 'Notify', label: 'Thông báo' },
    { value: 'Invoke', label: 'Kết nối' }
  ];

  readonly placeholders: { [key: string]: string } = placeholders;

  @Output() remove = new EventEmitter();

  formGroup: FormGroup = this._fb.group({
    type: ['', Validators.required],
    name: ['', Validators.required]
  });

  transforms = computed(() => [
    { value: 'String', label: 'String' },
    { value: 'Int', label: 'Int' },
    { value: 'Float', label: 'Float' },
    { value: 'Double', label: 'Double' },
    { value: 'Boolean', label: 'Boolean' },
    { value: 'DateTime', label: 'DateTime' },
    { value: 'Array', label: 'Array' }
  ]);

  categories = computed(() => [
    { value: 'Value', label: 'Value' },
    { value: 'Element', label: 'Element' }
  ]);

  methods = computed(() => [
    { value: 'HttpGet', label: 'HttpGet' },
    { value: 'HttpPost', label: 'HttpPost' },
    { value: 'HttpPut', label: 'HttpPut' },
    { value: 'HttpPatch', label: 'HttpPatch' },
    { value: 'HttpDelete', label: 'HttpDelete' }
  ]);

  ngOnInit(): void {
    this.formGroup.valueChanges.subscribe(() => {
      this.onChange(this.formGroup.value);
      this.onTouched();
    });
  }

  override writeValue(obj: T): void {
    super.writeValue(obj);

    this.formGroup.patchValue(obj);
    this.onStageTypeChanged();
  }

  onStageTypeChanged(): void {

    // Clear existing controls except 'name' and 'type'
    Object.keys(this.formGroup.controls).forEach((key) => {
      if (!['name', 'type'].includes(key)) {
        this.formGroup.removeControl(key);
      }
    });

    const type = this.formGroup.get('type')?.value;

    // Add controls based on type
    switch (type) {
      case 'Navigate':
        this.formGroup.addControl('endpoint', this._fb.control('', Validators.required));
        break;
      case 'Jump':
        this.formGroup.addControl('stageName', this._fb.control('', Validators.required));
        this.formGroup.addControl('when', this._fb.control(''));
        break;
      case 'Wait':
        this.formGroup.addControl('selector', this._fb.control('', Validators.required));
        this.formGroup.addControl('timeOnSeconds', this._fb.control(0, Validators.required));
        break;
      case 'Touch':
        this.formGroup.addControl('selector', this._fb.control('', Validators.required));
        this.formGroup.addControl('timeOnSeconds', this._fb.control(0, Validators.required));
        this.formGroup.addControl('repeatOn', this._fb.control(''));
        break;
      case 'Focus':
        this.formGroup.addControl('selector', this._fb.control('', Validators.required));
        break;
      case 'Input':
        this.formGroup.addControl('selector', this._fb.control('', Validators.required));
        this.formGroup.addControl('text', this._fb.control('', Validators.required));
        break;
      case 'Scroll':
        this.formGroup.addControl('selector', this._fb.control('', Validators.required));
        break;
      case 'Extract':
        this.formGroup.addControl('selector', this._fb.control('', Validators.required));
        this.formGroup.addControl('to', this._fb.control('', Validators.required));
        this.formGroup.addControl('as', this._fb.control('String', Validators.required));
        this.formGroup.addControl('category', this._fb.control('Value', Validators.required));
        break;
      case 'Make':
        this.formGroup.addControl('data', this._fb.control({ ctype: 'text' }, Validators.required));
        this.formGroup.addControl('to', this._fb.control('$void', Validators.required));
        this.formGroup.addControl('as', this._fb.control('String', Validators.required));
        break;
      case 'Notify':
        this.formGroup.addControl('from', this._fb.control('', Validators.required));
        this.formGroup.addControl('target', this._fb.control('', Validators.required));
        this.formGroup.addControl('message', this._fb.control('', Validators.required));
        break;
      case 'Invoke':
        this.formGroup.addControl('method', this._fb.control('HttpGet', Validators.required));
        this.formGroup.addControl('data', this._fb.control('', Validators.required));
        this.formGroup.addControl('options', this._fb.control(''));
        break;
      default:
        break;
    }

    this.formGroup.updateValueAndValidity();
  }

}