import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ContentChildren, EventEmitter, inject, Input, Output, QueryList } from "@angular/core";
import { NgFor, NgIf, NgTemplateOutlet } from "@angular/common";
import { TabPanelComponent } from "./tab-panel/tab-panel.component";

@Component({
  selector: 'onw-tabset',
  templateUrl: './tabset.component.html',
  styleUrl: 'tabset.component.scss',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    NgTemplateOutlet
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TabsetComponent {
  private readonly _cdf = inject(ChangeDetectorRef);
  @Input() tabActiveIndex = 0;
  @Output() tabActiveIndexChange = new EventEmitter<number>();

  @ContentChildren(TabPanelComponent, { descendants: false }) tabPanels!: QueryList<TabPanelComponent>;

  selectPanel(idx: number): void {
    this.tabActiveIndex = idx;
    this.tabActiveIndexChange.emit(idx);
    this._cdf.markForCheck();
  }
}