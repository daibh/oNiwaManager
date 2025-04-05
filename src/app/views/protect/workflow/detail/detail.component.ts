import { Component, computed, inject, signal } from "@angular/core";
import { FormArray, FormBuilder, FormControl, FormControlStatus, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { WorkflowService } from "../workflow.service";
import { isDefined } from "@share/operators/common.operator";
import { WorkflowSignalEvent } from "../workflow.model";
import { takeUntilDestroyed, toObservable } from "@angular/core/rxjs-interop";
import { filter, tap } from "rxjs";
import { DrawFlowComponent, IDrawflow, INodeEventContext } from "@share/components/drawflow";
import { DrawflowConnection, DrawflowConnectionDetail } from "drawflow";
import { Stage, StageType } from "../../protected.model";
import { NavigateComponent } from "./stages/navigate/navigate.component";
import { WaitComponent } from "./stages/wait/wait.component";
import { TouchComponent } from "./stages/touch/touch.component";
import { RouterComponent } from "./stages/router/router.component";
import { EnterComponent } from "./stages/enter/enter.component";
import { CommandComponent } from "./stages/command/command.component";
import { SwitcherComponent } from "./stages/switcher/switcher.component";
import { ScrollComponent } from "./stages/scroll/scroll.component";
import { StorageComponent } from "./stages/storage/storage.component";
import { ScriptComponent } from "./stages/script/script.component";
import { BroadcastComponent } from "./stages/broadcast/broadcast.component";

@Component({
  selector: 'onw-workflow-detail',
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.scss',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    DrawFlowComponent,
    NavigateComponent,
    WaitComponent,
    TouchComponent,
    EnterComponent,
    CommandComponent,
    ScrollComponent,
    RouterComponent,
    SwitcherComponent,
    StorageComponent,
    ScriptComponent,
    BroadcastComponent
],
  providers: []
})
export class DetailComponent {
  private readonly _fb = inject(FormBuilder);
  private readonly _service = inject(WorkflowService);
  private readonly _activatedRoute = inject(ActivatedRoute);

  readonly stageType = StageType;
  readonly formGroup!: FormGroup;

  readonly isDirty = signal(false);
  readonly status = signal<FormControlStatus>('VALID');
  readonly flowStageSignal = signal([]);
  readonly selectedNode = signal<string | undefined | number>(undefined);
  readonly isValid = computed(() => this.status() === 'VALID');
  readonly isLoaded = computed(() => this._service.isLoading()[WorkflowSignalEvent.loadWorkflowEvent] ?? false);
  readonly loadSubject$ = toObservable(this.isLoaded);
  readonly id = computed(() => this._activatedRoute.snapshot.params['id'] ?? '');
  readonly flowStages = computed(() => this.flowStageSignal().reduce(
    (acc: IDrawflow, _stage: any) => ({
      ...acc,
      [_stage.id]: {
        id: _stage.id,
        name: _stage.type,
        data: {},
        class: _stage.type,
        html: _stage.type,
        typenode: true,
        inputs: this.toNodeConntection(_stage.inputs),
        outputs: this.toNodeConntection(_stage.outputs),
        pos_x: _stage.pos_x,
        pos_y: _stage.pos_y
      }
    }),
    {} as IDrawflow)
  );

  toNodeConntection = (input: Record<string, DrawflowConnectionDetail[]>): Record<string, DrawflowConnection> => Object.keys(input).reduce(
    (obj, key) => ({ ...obj, [key]: { connections: input[key] } }),
    {} as Record<string, DrawflowConnection>
  );

  toControlConnection = (nodeConnections: Record<string, DrawflowConnection>): Record<string, DrawflowConnectionDetail[]> => Object.keys(nodeConnections).reduce(
    (obj, _key) => ({ ...obj, [_key]: nodeConnections[_key].connections }),
    {} as Record<string, DrawflowConnectionDetail[]>
  );

  get stages(): FormArray {
    return this.formGroup.get('stages') as FormArray;
  }

  constructor() {
    this.formGroup = this._fb.group({
      id: [this.id()],
      stages: this._fb.array([])
    });

    this.formGroup.statusChanges.pipe(
      takeUntilDestroyed(),
      tap(status => this.status.set(status))
    ).subscribe();

    this.formGroup.get('stages')!.valueChanges.pipe(
      takeUntilDestroyed(),
      tap(value => this.flowStageSignal.set(value ?? []))
    ).subscribe();

    this.loadSubject$.pipe(
      takeUntilDestroyed(),
      filter(_ => _),
      tap(() => {
        const workflow = this._service.workflow();
        const stages = workflow?.stages ?? [];

        if (!stages.length)
          this.addStage(0, 'Start', 'Start', 50, 50, {}, { 'output_1': [] });

        for (const stage of stages) {
          const stageCtrl = this.stages.controls.find(ctrl => ctrl.value?.id == stage.id);
          if (stageCtrl) { // do we need emit change event here?
            stageCtrl.patchValue(stage, { emitEvent: false });
            continue;
          }

          this.addStage(stage.id, stage.name, stage.type, stage.pos_x, stage.pos_y, stage.inputs, stage.outputs);
        }

        this.formGroup.patchValue(workflow!);
        this.formGroup.updateValueAndValidity();
      })
    ).subscribe();

    this._service.loadWorkflow(this.id());
  }

  isActive(stage: Stage | undefined): boolean {
    if (!isDefined(stage))
      return false;

    return this.selectedNode() == stage.id;
  }

  onNodeChanged($event: INodeEventContext): void {
    console.log($event);
    switch ($event.type) {
      case "nodeCreated":
        const { id, name: type, pos_x, pos_y, inputs: nodeInputs, outputs: nodeOutputs } = $event.node!;

        const inputs = this.toControlConnection(nodeInputs);
        const outputs = this.toControlConnection(nodeOutputs);
        this.addStage(id, '', type, pos_x, pos_y, inputs, outputs);
        break;
      case "nodeMoved":
        const { id: moveId, pos_x: newX, pos_y: newY } = $event.node!;
        if (!isDefined(moveId) || !isDefined(newX) || !isDefined(newY))
          return;

        const moveControl = this.stages.controls.find(_control => (_control.value as Stage).id == moveId);

        if (!isDefined(moveControl))
          return;

        const newMove = { ...(moveControl.value ?? {}), pos_x: newX, pos_y: newY };

        moveControl.patchValue(newMove);
        break;
      case "nodeRemoved":
        if (!isDefined($event.id))
          return;

        const removeIndex = this.stages.controls.findIndex(_control => (_control.value as Stage).id == $event.id);

        if (removeIndex === -1)
          return;

        this.stages.removeAt(removeIndex);
        this.stages.updateValueAndValidity();
        break;
      case "nodeSelected":
      case "nodeUnselected":
        this.selectedNode.set($event.id);
        break;
      case "connectionCreated":
      case "connectionRemoved":
        const { nodeInput, nodeOutput } = $event;

        if (!isDefined(nodeInput) || !isDefined(nodeOutput))
          return;

        const inputControl = this.stages.controls.find(_control => (_control.value as Stage).id == nodeInput!.id);
        const outputControl = this.stages.controls.find(_control => (_control.value as Stage).id == nodeOutput!.id);

        if (!isDefined(inputControl) || !isDefined(outputControl))
          return;

        const newInput = { ...(inputControl.value ?? {}), inputs: this.toControlConnection(nodeInput!.inputs) };
        const newOutput = { ...(outputControl.value ?? {}), outputs: this.toControlConnection(nodeOutput!.outputs) };

        inputControl.patchValue(newInput);
        outputControl.patchValue(newOutput);
        break;
      default:
        break;
    }
  }

  addStage(id: string | number, name: string, type: string, pos_x: number, pos_y: number, inputs: Record<string, DrawflowConnectionDetail[]>, outputs: Record<string, DrawflowConnectionDetail[]>): void {
    this.stages.push(new FormControl({ id, type, name, endpoint: '', pos_x, pos_y, inputs, outputs }));
  }

  removeStage(index: number): void {
    this.stages.removeAt(index);
  }

  onSave($event: MouseEvent): void {
    $event.preventDefault();

    this.isDirty.set(true);
    if (this.formGroup.invalid) {
      return;
    }

    const { id, stages } = this.formGroup.getRawValue();

    // Transform stages to include only necessary fields based on type
    const transformedStages = stages.map((stage: any) => {
      const { type, timeOnSeconds, ...rest } = stage;
      return {
        $type: type,
        type,
        timeOnSeconds: Number(timeOnSeconds),
        ...rest
      };
    });

    console.log({ id, stages: transformedStages, status: this.formGroup.status });
    this._service.updateStages({ id, stages: transformedStages });
  }

}