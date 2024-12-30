import { Injectable } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { BehaviorSubject } from 'rxjs';
import { environment } from '@environment/environment';

@Injectable({ providedIn: 'root' })
export class SignalrService {
  private readonly _isConnected$ = new BehaviorSubject<boolean>(false);
  private _connection!: HubConnection;

  isConnected$ = this._isConnected$.asObservable();

  constructor() {
    this._connection = new HubConnectionBuilder()
      .withUrl(`${environment.endpoint}/signals`, { withCredentials: true })
      .withAutomaticReconnect()
      .build();
  }

  reconnect(): void {
    this.disconnect();

    this._connection = new HubConnectionBuilder()
      .withUrl(`${environment.endpoint}/signals`, { withCredentials: true })
      .withAutomaticReconnect()
      .build();

    this.connect();
  }

  connect(): void {
    const _onConnected = () => {
      console.log('SignalR Connection Established.');
      this._isConnected$.next(true);
    }

    const _onDisconnected = (err: unknown) => {
      console.log('SignalR Connection Stopped.', err);
      this._isConnected$.next(false);
    }

    const _onFailured = (err: unknown) => {
      console.error('Error while starting connection: ', err);
      this._isConnected$.next(false);
    }

    this._connection.start().then(_onConnected).catch(_onFailured);
    this._connection.onclose(_onDisconnected);
    this._connection.onreconnected(_onConnected);
    this._connection.on('doAutomation', () => {
      console.log('Automation Started.');
    });
  }

  disconnect(): void {
    const _onDisconnected = () => {
      console.log('SignalR Connection Stopped.');
      this._isConnected$.next(false);
    }
    this._connection.stop().then(_onDisconnected);
  }

  addEventListener<T>(name: string, callback: (...args: T[]) => void): void {
    this._connection.off(name, callback);
    this._connection.on(name, callback);
  }

  removeEventListener<T>(name: string, callback?: <T>(...args: T[]) => void): void {
    if (callback) {
      this._connection.off(name, callback);
      return;
    }

    this._connection.off(name);
  }

  dispatch(name: string, ...args: unknown[]): void {
    if (this._connection.state !== 'Connected') {
      return;
    }

    this._connection.invoke(name, ...args);
  }
}
