import { Directive, inject, input, TemplateRef } from '@angular/core';

@Directive({
  selector: 'ng-template[drawflowTemplate]'
})
export class DrawflowTemplateDirective {
  readonly templateRef = inject(TemplateRef);
  readonly drawflowTemplate = input.required<string>();
}
