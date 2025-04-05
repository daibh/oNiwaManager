import { Component, effect, ElementRef, HostListener, inject, input, OnInit, output, QueryList, ViewChildren, ViewContainerRef } from "@angular/core";
import Drawflow from 'drawflow';
import { IDrawflow, INodeEventContext } from "../drawflow.model";
import { DrawflowTemplateDirective } from "../drawflow-templates/drawflow-templates.directive";
import { toNumber } from "@share/operators";

@Component({
  selector: 'onw-drawflow-chart',
  templateUrl: './drawflow-chart.component.html',
  styleUrl: './drawflow-chart.component.scss',
  imports: [DrawflowTemplateDirective]
})
export class DrawflowChartComponent implements OnInit {
  private readonly _nativeElement = inject(ElementRef).nativeElement;
  private readonly _viewContainerRef = inject(ViewContainerRef);
  readonly editor: Drawflow = new Drawflow(this._nativeElement);

  readonly data = input<IDrawflow>();

  readonly nodeChange = output<INodeEventContext>();

  @ViewChildren(DrawflowTemplateDirective, { emitDistinctChangesOnly: true }) drawflowTemplates!: QueryList<DrawflowTemplateDirective>;

  constructor() {
    effect(() => this.editor.import({ drawflow: { Home: { data: this.data() ?? {} } } }));
  }

  ngOnInit(): void {
    this.editor.useuuid = false;
    this.editor.reroute = true;
    this.editor.curvature = 0.75;
    this.editor.start();
  }

  ngAfterViewInit(): void {
    this._initTemplates();
    this._initEvents();
  }

  private _initTemplate(template: DrawflowTemplateDirective): void {
    const { templateRef, drawflowTemplate } = template;
    const embeddedViewRef = this._viewContainerRef.createEmbeddedView(templateRef);

    // Detect changes after view is added
    embeddedViewRef.detectChanges();
    // register node type with editor
    this.editor.registerNode(drawflowTemplate(), embeddedViewRef.rootNodes[0], undefined, undefined);

    embeddedViewRef.destroy(); // Destroy the view to clean up Angular's tracking
  }

  private _initTemplates(): void {
    this.drawflowTemplates.forEach(_template => this._initTemplate(_template));
  }

  private _initEvents(): void {
    this.editor.on('nodeCreated', (id) => {
      const node = this.editor.getNodeFromId(id);
      this.nodeChange.emit({ type: 'nodeCreated', id, node });
    });

    this.editor.on('nodeRemoved', (id) => {
      this.nodeChange.emit({ type: 'nodeRemoved', id });
    });

    this.editor.on('nodeMoved', (id) => {
      const node = this.editor.getNodeFromId(id);
      this.nodeChange.emit({ type: 'nodeMoved', id, node });
    });

    this.editor.on('nodeSelected', (id) => {
      const node = this.editor.getNodeFromId(id);
      this.nodeChange.emit({ type: 'nodeSelected', id, node });
    });

    this.editor.on('nodeUnselected', () => {
      this.nodeChange.emit({ type: 'nodeUnselected' });
    });

    this.editor.on('connectionCreated', (connection) => {
      const nodeInput = this.editor.getNodeFromId(connection.input_id);
      const nodeOutput = this.editor.getNodeFromId(connection.output_id);
      this.nodeChange.emit({ type: 'connectionCreated', connection, nodeInput, nodeOutput });
    });

    this.editor.on('connectionRemoved', (connection) => {
      const nodeInput = this.editor.getNodeFromId(connection.input_id);
      const nodeOutput = this.editor.getNodeFromId(connection.output_id);
      this.nodeChange.emit({ type: 'connectionRemoved', connection, nodeInput, nodeOutput });
    });
  }

  private _isDefinedTemplate(name: string): boolean {
    return this.drawflowTemplates.some(({ drawflowTemplate }) => drawflowTemplate() === name);
  }

  private _addNodeToDrawFlow(name: string, input: number, output: number, posX: number, posY: number): void {
    if (this.editor.editor_mode === 'fixed' || !this._isDefinedTemplate(name)) {
      return;
    }

    const { zoom, precanvas } = this.editor;
    const { clientWidth, clientHeight } = precanvas;
    const { x: clientRectX, y: clientRectY } = precanvas.getBoundingClientRect();
    posX = posX * (clientWidth / (clientWidth * zoom)) - (clientRectX * (clientWidth / (clientWidth * zoom)));
    posY = posY * (clientHeight / (clientHeight * zoom)) - (clientRectY * (clientHeight / (clientHeight * zoom)));

    this.editor.addNode(name, input, output, posX, posY, name, {}, name, true);
  }

  // Prevent default to allow drop
  @HostListener('dragover', ['$event'])
  onDragOver(event: DragEvent): void {
    event.preventDefault();
  }

  @HostListener('drop', ['$event'])
  onDrop($event: DragEvent): void {
    $event.preventDefault();

    const node = $event.dataTransfer!.getData("node");
    const input = toNumber($event.dataTransfer!.getData("input"), 1);
    const output = toNumber($event.dataTransfer!.getData("output"), 1);

    this._addNodeToDrawFlow(node, input, output, $event.clientX, $event.clientY);
  }
}