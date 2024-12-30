import { Component, inject } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { TourService } from "../tour.service";
import { isDefined } from "@share/operators/common.operator";
import { LowerCasePipe } from "@angular/common";

@Component({
  selector: 'onw-auto-tour-edit',
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.scss',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    LowerCasePipe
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
    options: 'Bổ sung'
  };

  readonly complexControlDefinition: { [key: string]: { [key: string]: { [key: string]: string[] } } } = {
    make: {
      data: {
        text: ['value'],
        variable: ['name'],
        expression: ['leftOperand', 'operator', 'rightOperand']
      }
    }
  };

  isDirty = false;
  isComplexControl = (stage: string, control: string) => isDefined(this.complexControlDefinition[stage]) && isDefined(this.complexControlDefinition[stage][control]);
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
    this.stages.push(
      this._fb.group({
        type: ['', Validators.required],
        name: ['', Validators.required],
        endpoint: [''],
        stageName: [''],
        when: [''],
        selector: [''],
        timeOnSeconds: [0],
        repeatOn: [''],
        text: [''],
        to: [''],
        as: [''],
        leftOperand: [''],
        operator: [''],
        rightOperand: [''],
        category: [0],
        value: [],
        collection: [''],
        indicator: [''],
        from: [''],
        target: [''],
        message: [''],
        method: [''],
        data: [''],
        options: ['']
      })
    );
  }

  removeStage(index: number): void {
    this.stages.removeAt(index);
  }

  stageSpecificControls(stageType: string): string[] {
    switch (stageType) {
      case 'Navigate':
        return ['endpoint'];
      case 'Jump':
        return ['stageName', 'when'];
      case 'Wait':
        return ['selector', 'timeOnSeconds'];
      case 'Touch':
        return ['selector', 'repeatOn', 'timeOnSeconds'];
      case 'Focus':
        return ['selector'];
      case 'Input':
        return ['selector', 'text'];
      case 'Scroll':
        return ['selector'];
      case 'Extract':
        return ['selector', 'to', 'as', 'category'];
      case 'Make':
        return ['data', 'to', 'as'];
      case 'Notify':
        return ['from', 'target', 'message'];
      case 'Invoke':
        return ['method', 'data', 'options'];
      default:
        return [];
    }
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