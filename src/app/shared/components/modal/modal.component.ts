
import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'onw-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  imports: [],
})
export class ModalComponent {
  readonly title = input<string>('Modal Title');
  readonly isShown = model<boolean>(false);
  readonly withFooter = model<boolean>(true);
  readonly onOk = output();
  readonly onCancel = output();
  readonly onClose = output();

  open(): void {
    this.isShown.set(true);
  }

  close(): void {
    this.isShown.set(false);
  }

  handleOk($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();

    this.onOk.emit();
  }
  
  handleCancel($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();

    this.onCancel.emit();
    this.close();
  }

  handleClose($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();

    this.onClose.emit();
    this.close();
  }
}