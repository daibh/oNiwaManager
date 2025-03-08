import { Component, inject } from "@angular/core";
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { TourService } from "../tour.service";
import { isDefined } from "@share/operators/common.operator";
import { StageComponent } from "./components/stage/stage.component";

@Component({
  selector: 'onw-auto-tour-edit',
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    StageComponent
  ],
  providers: []
})
export class EditComponent {
  private readonly _fb = inject(FormBuilder);
  private readonly _service = inject(TourService);

  readonly formGroup!: FormGroup;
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

  readonly controls: { [key: string]: string } = {
    endpoint: 'Điểm đến',
    stageName: 'Tên bối cảnh',
    when: 'Khi',
    selector: 'Bộ chọn',
    timeOnSeconds: 'Thời gian (giây)',
    repeatOn: 'Lặp lại',
    text: 'Nội dung',
    to: 'Điểm đến',
    as: 'Kiểu',
    value: 'Giá trị',
    leftOperand: 'Toán hạng 1',
    operator: 'Toán tử',
    rightOperand: 'Toán hạng 2',
    category: 'Dưới dạng',
    from: 'Từ',
    target: 'Đích',
    message: 'Mô tả',
    method: 'Phương thức',
    data: 'Dữ liệu',
    options: 'Bổ sung',
    name: 'Tên biến'
  };

  readonly complexControlDefinition: { [key: string]: { [key: string]: { [key: string]: string[] } } } = {
    Make: {
      data: {
        text: ['value'],
        variable: ['name'],
        expression: ['leftOperand', 'operator', 'rightOperand']
      }
    }
  };

  isDirty = false;
  isComplexControl = (stage: string, control: string) => isDefined(this.complexControlDefinition[stage]?.[control]);
  complexControlItems = (stage: string, control: string) => this.isComplexControl(stage, control) ? Object.keys(this.complexControlDefinition[stage][control]) : [];
  complexControlItemDetail = (stage: string, control: string, type: string) => this.isComplexControl(stage, control) ? this.complexControlDefinition[stage][control][type] : []

  get stages(): FormArray {
    return this.formGroup.get('stages') as FormArray;
  }

  constructor() {
    this.formGroup = this._fb.group({
      id: [''],
      name: ['', Validators.required],
      stages: this._fb.array([])
    });
    this.addStage();
  }

  addStage(): void {
    this.stages.push(new FormControl({ type: 'Navigate', name: '', endpoint: '' }));
  }

  removeStage(index: number): void {
    this.stages.removeAt(index);
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();

    this.isDirty = true;
    if (this.formGroup.invalid) {
      return;
    }

    const { id, name, stages } = this.formGroup.getRawValue();

    // Transform stages to include only necessary fields based on type
    const transformedStages = stages.map((stage: any) => {
      const { type, timeOnSeconds, ...rest } = stage;
      return {
        $type: type,
        type,
        timeOnSeconds: Number(timeOnSeconds),
        ...rest
      };
    });

    console.log({ id, name, stages: transformedStages });
    this._service.create({ id, name, stages: transformedStages });
  }

}