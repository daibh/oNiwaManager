import { computed, Directive, effect, ElementRef, inject, input, OnDestroy, OnInit, Renderer2, untracked } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { createPopper, Placement, Options, Instance, Modifier } from '@popperjs/core';
import { isDefined } from '@share/operators';
import { fromEvent, merge, Observable, Subject, Subscription } from 'rxjs';
import { filter, takeUntil, tap } from 'rxjs/operators';

@Directive({
  selector: '[nwPopper]',
  exportAs: 'nwPopper',
  standalone: true,
})
export class PopperDirective implements OnInit, OnDestroy {
  private readonly _destroy$ = new Subject();
  protected readonly el: ElementRef = inject(ElementRef);
  protected readonly renderer: Renderer2 = inject(Renderer2);
  protected readonly defaultConfig: Options = { placement: 'bottom-start', strategy: 'fixed', modifiers: [{ name: 'offset', options: { offset: [0, -2] } }] };

  readonly target = input.required<HTMLElement>();
  // Optional hint target if you desire using other element than specified one
  readonly nwPopper = input<HTMLElement>();
  // Its positioning (check docs for available options)
  readonly placement = input<Placement>();
  readonly modifiers = input<Partial<Modifier<any, any>>[]>([{ name: 'offset', options: { offset: [0, -2] } }]);
  readonly behavior = input<'trigger' | 'hover'>('trigger');
  readonly reference = computed<HTMLElement>(() => isDefined(this.nwPopper()) ? this.nwPopper() : this.el.nativeElement);
  private _listener$!: Observable<Event>;
  private _subscription: Subscription = Subscription.EMPTY;

  // The popper instance
  protected popper?: Instance;

  constructor() {
    effect(() => {
      const reference: HTMLElement = this.reference();
      const behavior = this.behavior();
      untracked(() => {
        this._subscription.unsubscribe();
        this._listener$ = behavior === 'trigger' ? fromEvent(reference, 'click') : merge(fromEvent(reference, 'mouseenter'), fromEvent(reference, 'mouseleave'));

        this._subscription = this._listener$
          .pipe(
            takeUntil(this._destroy$),
            filter(() => this.popper != null),
            tap(() => this.toggleState())
          )
          .subscribe();
      });
    })
  }

  ngOnInit(): void {
    const target = this.target();
    const placement = this.placement() || this.defaultConfig.placement;
    const modifiers = this.modifiers() || this.defaultConfig.modifiers;
    this.popper = createPopper(this.reference(), target, { ...this.defaultConfig, placement, modifiers });
    this.renderer.setStyle(target, 'display', 'none');
  }

  ngOnDestroy(): void {
    if (!this.popper) {
      return;
    }

    this.popper.destroy();
  }

  protected toggleState(): void {
    const target = this.target();
    const show = target.classList.contains('show');

    if (show) {
      this.renderer.setStyle(target, 'display', 'none');
      this.renderer.removeClass(target, 'show');
      return;
    }

    this.renderer.removeStyle(target, 'display');
    this.renderer.addClass(target, 'show');

    this.popper!.update();
  }
}
