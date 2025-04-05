import { Component, inject } from "@angular/core";
import { ActivatedRoute, RouterLinkWithHref, RouterOutlet } from "@angular/router";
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
    ExtensionComponent
  ],
  providers: [BrowserService, ExtensionService]
})
export class ManagementComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);

  get isShowOutlet(): boolean {
    return isDefined(this._activatedRoute.firstChild);
  }

  activeSection = 0;

  constructor() {
    this._activatedRoute.queryParams.pipe(
      takeUntilDestroyed(),
      tap(_param => {
        const activeSection = Number(_param['section']);
        this.activeSection = isNaN(activeSection) ? this.activeSection : activeSection;
      })
    ).subscribe();
  }

}