import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { AbstractControlComponent } from "@share/components";
import { MakeExpression, MakeText, MakeVariable } from "../../../../tour.model";
import { NgTemplateOutlet } from "@angular/common";
import { placeholders } from "./make.const";

@Component({
  selector: 'onw-stage-make',
  templateUrl: './make.component.html',
  styleUrls: ['./make.component.scss'],
  imports: [
    ReactiveFormsModule,
    NgTemplateOutlet
  ]
})
export class MakeComponent extends AbstractControlComponent<MakeText | MakeVariable | MakeExpression> {
  private readonly _fb = inject(FormBuilder);

  readonly types = [
    { value: 'text', label: 'Giá trị' },
    { value: 'variable', label: 'Tham chiếu' },
    { value: 'script', label: 'Kịch bản' },
    { value: 'expression', label: 'Biểu thức' }
  ];

  readonly formGroup: FormGroup = this._fb.group({
    ctype: ['', Validators.required]
  });

  readonly placeholders: { [key: string]: string } = placeholders;

  get operators(): { value: string, label: string }[] {
    return [
      { value: 'Add', label: 'Cộng' },
      { value: 'Subtract', label: 'Trừ' },
      { value: 'Multiply', label: 'Nhân' },
      { value: 'Divide', label: 'Chia' },
      { value: 'Mod', label: 'Chia dư' }
    ];
  }

  get type(): string {
    return this.formGroup.get('ctype')?.value;
  }

  ngOnInit(): void {
    this.formGroup.valueChanges.subscribe(() => {
      this.onChange(this.formGroup.value);
      this.onTouched();
    });
  }

  override writeValue(obj: MakeText | MakeVariable | MakeExpression): void {
    super.writeValue(obj);

    this.formGroup.patchValue(obj);
    this.onMakeTypeChanged();
  }

  onMakeTypeChanged(): void {
    // Clear existing controls except 'ctype'
    Object.keys(this.formGroup.controls).forEach((key) => {
      if (!['ctype'].includes(key)) {
        this.formGroup.removeControl(key);
      }
    });

    const type = this.formGroup.get('ctype')?.value;
    // Add controls based on type
    switch (type) {
      case 'text':
        this.formGroup.addControl('value', this._fb.control('', Validators.required));
        break;
      case 'variable':
        this.formGroup.addControl('name', this._fb.control('', Validators.required));
        break;
      case 'script':
        this.formGroup.addControl('script', this._fb.control('', Validators.required));
        this.formGroup.addControl('arguments', this._fb.control('', Validators.required));
        break;
      case 'expression':
        this.formGroup.addControl('leftOperand', this._fb.control('', Validators.required));
        this.formGroup.addControl('operator', this._fb.control('Add', Validators.required));
        this.formGroup.addControl('rightOperand', this._fb.control('', Validators.required));
        break;
      default:
        break;
    }

    this.formGroup.updateValueAndValidity();
  }
}