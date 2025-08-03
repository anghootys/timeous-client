import {inject, Injectable, signal} from '@angular/core';
import {BehaviorSubject, catchError, interval, NEVER, of, Subscription, switchMap, timeout} from 'rxjs';
import {ConnectivityCheckApi} from '../../proxy/connectivity-check.api';

export enum ConnectionState {
  CONNECTED = "connected",
  CONNECTING = "connecting",
  DISCONNECTED = "disconnected",
}

@Injectable({
  providedIn: 'root'
})
export class ConnectivityService {
  public isSettingUpConectivity = signal<boolean>(false);
  private connectionStatus = new BehaviorSubject<ConnectionState>(ConnectionState.DISCONNECTED);
  private connectivityCheckAPI = inject(ConnectivityCheckApi);
  private pingIntervalSubscription: Subscription | null = null;

  constructor() {
    if (this.status === ConnectionState.DISCONNECTED) {
      this.connect();
    }
  }

  public get status$() {
    return this.connectionStatus.asObservable();
  }

  public get status() {
    return this.connectionStatus.value;
  }

  public get isConnected() {
    return this.status === ConnectionState.CONNECTED;
  }

  public connect() {
    if (this.isConnected)
      return;

    if (!this.pingIntervalSubscription)
      this.pingIntervalSubscription = interval(2000)
        .pipe(
          switchMap(() => this.isSettingUpConectivity() ? NEVER : of(this.ping()))
        )
        .subscribe();
    else if (this.isSettingUpConectivity())
      this.ping();
  }

  public ping() {
    if (this.status == ConnectionState.DISCONNECTED)
      this.connectionStatus.next(ConnectionState.CONNECTING);

    this.connectivityCheckAPI
      .ping()
      .pipe(
        timeout(2000),
        catchError(() => of(null))
      ).subscribe(x => {
      if (x == null)
        this.connectionStatus.next(ConnectionState.DISCONNECTED);
      else if (x!.status == 204)
        this.connectionStatus.next(ConnectionState.CONNECTED);
    });

    return true;
  }
}
