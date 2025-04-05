import { Component, ElementRef, inject, input, output } from "@angular/core";
import Drawflow from 'drawflow';
import { IDrawflow, INodeEventContext } from "./drawflow.model";
import { DrawflowNavigationComponent } from "./drawflow-navigation/drawflow-navigation.component";
import { DrawflowChartComponent } from "./drawflow-chart/drawflow-chart.component";

@Component({
  selector: 'onw-drawflow',
  templateUrl: './drawflow.component.html',
  styleUrl: './drawflow.component.scss',
  imports: [
    DrawflowNavigationComponent,
    DrawflowChartComponent
  ]
})
export class DrawFlowComponent {
  private readonly _nativeElement = inject(ElementRef).nativeElement;
  readonly editor: Drawflow = new Drawflow(this._nativeElement);

  readonly data = input<IDrawflow>();
  readonly nodeChange = output<INodeEventContext>();
}