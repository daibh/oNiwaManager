import { Component, computed, inject, OnInit, signal, Signal, WritableSignal } from "@angular/core";
import { Subject } from "rxjs";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { FreeListControl, TableColumnDirective, TableComponent, ToggleControl } from "@share/components";
import { IClientProcess, IDevice, IDeviceProcess, TerminalRequest } from "../../protected.model";
import { NgIf } from "@angular/common";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { TerminalService } from "./terminal.service";
import { TerminalEvent } from "./terminal.model";
import { ProtectedService } from "../../protected.service";
import { DeviceStatePipe } from "./device-state.pipe";
import { ModalComponent } from "@share/components/modal/modal.component";
import { isDefined } from "@share/operators";
import { ScheduleComponent } from "../schedule/schedule.component";

@Component({
  selector: 'onw-client-terminal',
  templateUrl: './terminal.component.html',
  styleUrl: './terminal.component.scss',
  imports: [
    NgIf,
    RouterLink,
    ReactiveFormsModule,
    TableComponent,
    TableColumnDirective,
    ToggleControl,
    FreeListControl,
    DeviceStatePipe,
    ModalComponent,
    ScheduleComponent
  ],
  providers: [TerminalService]
})
export class TerminalComponent implements OnInit {
  private readonly _destroy$ = new Subject();
  private readonly _service = inject(TerminalService);
  private readonly _protectedService = inject(ProtectedService);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _fb = inject(FormBuilder);

  readonly modal: WritableSignal<boolean> = signal(false);

  isLoading: Signal<boolean> = computed(() => this._service.isLoading()[TerminalEvent.loadClientEvent] ?? false);
  isWaking: Signal<boolean> = computed(() => this._service.isLoading()[TerminalEvent.wakeClientEvent] ?? false);
  isWaked: Signal<boolean> = computed(() => this._protectedService.clientProcess().some(_ => _.clientId === this.clientId));
  showModal: Signal<boolean> = computed(() => this.modal());
  deviceProcess: Signal<IDeviceProcess[]> = computed(() => this._protectedService.deviceProcess());
  clientProcess: Signal<IClientProcess | undefined> = computed(() => this._protectedService.clientProcess().find(x => x.clientId === this.clientId));
  isConnected: Signal<boolean> = computed(() => this.isWaked() && isDefined(this.clientProcess()?.connectionId));

  readonly formGroup: FormGroup = this._fb.group({
    id: [],
    clientId: [this.clientId, Validators.required],
    name: ['', Validators.required],
    isMobile: [false],
    arguments: []
  });
  
  get devices(): Signal<IDevice[]> {
    return this._service.devices;
  }

  get clientId(): string {
    return this._activatedRoute.snapshot.params['clientId'];
  }

  showCreateModal = false;
  showCreateScheduleModal = false;
  deviceNameList = signal<string[]>([]);

  ngOnInit(): void {
    this._loadData();
  }

  private _loadData(): void {
    this._service.loadClient(this.clientId);
  }

  wakeOrTerminateClient($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();

    const isWaked = this.isWaked();
    this._service[isWaked ? 'terminateClient' : 'wakeupClient'](this.clientId);
  }

  createDriver($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();

    this.formGroup.patchValue({ clientId: this.clientId });
    this.showCreateModal = true;
  }

  onCancel(): void {
    this.formGroup.reset();
  }

  onSave(): void {
    if (this.formGroup.invalid) {
      this.formGroup.markAllAsTouched();
      return;
    }

    const data = this.formGroup.getRawValue();

    this._service.createOrUpdateDriver(data);
    this.showCreateModal = false;
  }

  createSchedule($event: MouseEvent): void {
    $event.preventDefault();
    $event.stopPropagation();
    this.showCreateScheduleModal = true;
  }

  onSaveSchedule(): void {

  }

  onCancelSchedule(): void {
    this.showCreateScheduleModal = false;
  }

  makeProfileRequest(profileIdList: string[], command: TerminalRequest): void {
    this._service.makeProfileRequest(this.clientId, profileIdList, command);
  }
}