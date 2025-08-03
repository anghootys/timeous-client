import {Component, inject, OnDestroy, signal} from '@angular/core';
import {ConnectionState, ConnectivityService} from '../../shared/services/connectivity-service/connectivity-service';
import {SubscriptionSafety} from '../../shared/classes/subscription-safety';

@Component({
  selector: 'app-connection-status',
  imports: [],
  templateUrl: './connection-status.html',
  styleUrl: './connection-status.css'
})
export class ConnectionStatus extends SubscriptionSafety implements OnDestroy {
  protected readonly ConnectionState = ConnectionState;
  private connectivityService = inject(ConnectivityService);
  protected connectionStatus = signal<ConnectionState>(this.connectivityService.status);

  constructor() {
    super();

    this.registerSubscription(
      this.connectivityService.status$.subscribe(s => this.connectionStatus.set(s))
    );
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }
}
