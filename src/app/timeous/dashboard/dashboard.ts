import {Component, inject, OnDestroy, signal} from '@angular/core';
import {DashboardBox} from './dashboard-box/dashboard-box';
import {ConnectionState, ConnectivityService} from '../../shared/services/connectivity-service/connectivity-service';
import {SubscriptionSafety} from '../../shared/classes/subscription-safety';
import {ToasterService} from '../../shared/components/toaster/toaster-service';
import {IEnginStatDTO, StatApi} from '../../shared/proxy/stat.api';
import {TestApi} from '../../shared/proxy/test.api';
import {catchError, of} from 'rxjs';

@Component({
  selector: 'app-dashboard',
  imports: [
    DashboardBox
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard extends SubscriptionSafety implements OnDestroy {
  private connectivityService = inject(ConnectivityService);
  private connectionStatus = signal<ConnectionState>(this.connectivityService.status);

  private toast = inject(ToasterService);

  private statAPI = inject(StatApi);

  private testAPI = inject(TestApi);

  constructor() {
    super();

    this.registerSubscription(
      this.connectivityService.status$.subscribe(status => this.connectionStatus.set(status))
    );
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }

  protected testSwitch() {
    if (!this.testConnection())
      return;

    this.testAPI
      .testSwitch()
      .pipe(
        catchError(() => of(false))
      )
      .subscribe((res) => {
        if (res === false) {
          this.toast.error("Switch test failed.");
        } else {
          this.toast.success("Switch test successfully.");
        }
      });
  }

  protected fetchEngineStat() {
    if (!this.testConnection())
      return;

    this.statAPI
      .getEngineStat()
      .pipe(
        catchError(() => of(false))
      )
      .subscribe((res) => {
        if (res === false) {
          this.toast.error("Could not fetch engine stat.");
        } else {
          this.toast.info(`Engine is <b>${(res as IEnginStatDTO).engine_state}</b> right now.`);
        }
      });
  }

  private testConnection(): boolean {
    if (this.connectionStatus() !== ConnectionState.CONNECTED) {
      this.toast.error("You are not connected to the board.");
      return false;
    }

    return true;
  }
}
