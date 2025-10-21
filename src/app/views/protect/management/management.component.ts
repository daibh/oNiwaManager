import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, Router, RouterLinkWithHref, RouterOutlet } from "@angular/router";
import { ReactiveFormsModule } from "@angular/forms";
import { isDefined } from "src/app/shared/operators/common.operator";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { tap } from "rxjs";
import { TabContentDirective, TabPanelComponent, TabsetComponent } from "@share/components";
import { UserComponent } from "./user/user.component";
import { BrowserComponent } from "./browser/browser.component";
import { BrowserService } from "./browser/browser.service";
import { ExtensionComponent } from "./extension/extension.component";
import { ExtensionService } from "./extension/extension.service";
import { ProxyComponent } from "./proxy/proxy.component";
import { ProxyService } from "./proxy/proxy.service";

@Component({
  selector: 'onw-management',
  templateUrl: './management.component.html',
  styleUrl: './management.component.scss',
  imports: [
    RouterLinkWithHref,
    ReactiveFormsModule,
    RouterOutlet,
    TabsetComponent,
    TabPanelComponent,
    TabContentDirective,
    UserComponent,
    BrowserComponent,
    ProxyComponent,
    ExtensionComponent
  ],
  providers: [BrowserService, ProxyService, ExtensionService]
})
export class ManagementComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _router = inject(Router);

  readonly tabActiveIndex = signal(0);

  get isShowOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  constructor() {
    this._activatedRoute.queryParams.pipe(
      takeUntilDestroyed(),
      tap(_param => {
        const activeSection = Number(_param['section']);
        this.tabActiveIndex.update(tabActiveIndex => isNaN(activeSection) ? tabActiveIndex : activeSection);
      })
    ).subscribe();
  }

  onTabActiveIndexChange(idx: number): void {
    this._router.navigate(['/', 'management'], { queryParams: { section: idx } });
  }

}