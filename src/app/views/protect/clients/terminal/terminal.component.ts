import { Component, computed, inject, OnInit, Signal } from "@angular/core";
import { Subject } from "rxjs";
import { ClientService } from "../clients.service";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { TableColumnDirective, TableComponent } from "@share/components";
import { IProfileStack, TerminalRequest } from "../../protected.model";
import { ClientEvent } from "../clients.model";
import { NgIf } from "@angular/common";

@Component({
  selector: 'onw-client-terminal',
  templateUrl: './terminal.component.html',
  styleUrl: './terminal.component.scss',
  imports: [
    NgIf,
    RouterLink,
    TableComponent,
    TableColumnDirective,
  ],
  providers: []
})
export class TerminalComponent implements OnInit {
  private readonly _service = inject(ClientService);
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _destroy$ = new Subject();

  isLoading: Signal<boolean> = computed(() => this._service.isLoading()[ClientEvent.loadClientEvent] ?? false);
  
  get profiles(): Signal<IProfileStack[]> {
    return this._service.profiles;
  }

  get clientId(): string {
    return this._activatedRoute.snapshot.params['clientId'];
  }

  ngOnInit(): void {
    this._loadData();
  }

  private _loadData(): void {
    this._service.loadClient(this.clientId);
  }

  makeProfileRequest(profileIdList: string[], command: TerminalRequest): void {
    this._service.makeProfileRequest(this.clientId, profileIdList, command);
  }
}