import { Component } from "@angular/core";

@Component({
  selector: 'onw-drawflow-navigation',
  templateUrl: './drawflow-navigation.component.html',
  styleUrl: './drawflow-navigation.component.scss'
})
export class DrawflowNavigationComponent {
  drag($event: DragEvent): void {
    $event.dataTransfer!.setData("node", ($event.target as HTMLElement).getAttribute('data-node')!);
    $event.dataTransfer!.setData("input", ($event.target as HTMLElement).getAttribute('data-input')!);
    $event.dataTransfer!.setData("output", ($event.target as HTMLElement).getAttribute('data-output')!);
  }
}