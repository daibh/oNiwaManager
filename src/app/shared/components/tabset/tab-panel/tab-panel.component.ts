import { Component, ContentChild, Input, TemplateRef, ViewChild } from "@angular/core";
import { TabContentDirective } from "./tab-content.directive";
import { NgIf, NgTemplateOutlet } from "@angular/common";

@Component({
  selector: 'onw-tab-panel',
  template: `
    <ng-template>
      <ng-content></ng-content>
    </ng-template>
  `,
  standalone: true,
  imports: [
    NgIf,
    NgTemplateOutlet
  ]
})
export class TabPanelComponent {
  @Input() title!: string;

  @ViewChild(TemplateRef, { static: true }) defaultContentTemplate!: TemplateRef<unknown>;
  @ContentChild(TabContentDirective, { read: TemplateRef<unknown>, static: true }) explicitContentTemplate?: TemplateRef<unknown>;

  get contentTemplate(): TemplateRef<unknown> {
    return this.explicitContentTemplate ?? this.defaultContentTemplate;
  }
}