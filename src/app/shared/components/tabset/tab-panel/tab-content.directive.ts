import { Directive } from "@angular/core";

@Directive({
  selector: 'ng-template[tabContent]',
  exportAs: 'tabContent',
  standalone: true
})
export class TabContentDirective { }