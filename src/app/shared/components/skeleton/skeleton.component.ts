
import { Component, Input } from "@angular/core";

@Component({
  selector: 'onw-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrl: './skeleton.component.scss',
  standalone: true,
  imports: []
})
export class SkeletonComponent {
  private _appearance: 'circle' | 'line' = 'line';
  private _animation: 'progress' | 'pulse' = 'progress';
  private _items: number[] = [0];

  @Input() set appearance(value: 'circle' | 'line') {
    this._appearance = value;
  }
  @Input() set animation(value: 'progress' | 'pulse') {
    this._animation = value;
  }
  @Input() set count(value: number) {
    this._items = Array.from({ length: value || 1 }, (_, idx) => idx);
  }

  get appearance(): 'circle' | 'line' {
    return this._appearance;
  }

  get animation(): 'progress' | 'pulse' {
    return this._animation;
  }

  get items(): number[] {
    return this._items;
  }
}