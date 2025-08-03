import {Component, inject, OnDestroy, OnInit, signal} from '@angular/core';
import {IconButton} from '../../../shared/components/icon-button/icon-button';
import {FormsModule} from '@angular/forms';
import {ConnectionState, ConnectivityService} from '../../../shared/services/connectivity-service/connectivity-service';
import {SubscriptionSafety} from '../../../shared/classes/subscription-safety';
import {NgClass} from '@angular/common';
import {IpService, isIPAddressValid} from '../../../shared/services/ip-service/ip-service';
import {ToasterService} from '../../../shared/components/toaster/toaster-service';
import {SlideUpService} from '../../../shared/components/slide-up/slide-up-service';


@Component({
  selector: 'app-connectivity-settings',
  imports: [
    IconButton,
    FormsModule,
    NgClass
  ],
  templateUrl: './connectivity-settings.html',
  styleUrl: './connectivity-settings.css'
})
export class ConnectivitySettings extends SubscriptionSafety implements OnInit, OnDestroy {
  protected boardIPAddress = signal<string>("");
  protected ipAddressError = signal<string>("");
  protected ipAddressSuccess = signal<string>("");
  protected readonly ConnectionState = ConnectionState;
  private connectivityService = inject(ConnectivityService);
  protected connectionStatus = signal<ConnectionState>(this.connectivityService.status);
  private ipService = inject(IpService);
  private toast = inject(ToasterService);
  private slideUpService = inject(SlideUpService);

  constructor() {
    super();

    this.registerSubscription(
      this.connectivityService.status$.subscribe(s => {
        if (s === ConnectionState.CONNECTED && this.connectionStatus() !== ConnectionState.CONNECTED) {
          this.toast.success("Connected to board successfully.");
          this.slideUpService.close();
        } else if (s === ConnectionState.DISCONNECTED && this.connectionStatus() === ConnectionState.CONNECTING) {
          this.toast.error("Could not connect to the board.");
        }
        this.connectionStatus.set(s);
      }),
      this.ipService.boardIP$.subscribe(ip => this.boardIPAddress.set(ip))
    );
  }

  ngOnInit() {
    this.connectivityService.isSettingUpConectivity.set(true);
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
    this.connectivityService.isSettingUpConectivity.set(false);
  }

  protected changeIPAddress(): boolean {
    if (this.connectionStatus() == ConnectionState.CONNECTED) {
      this.toast.error("IP Address can not be changed while connected to board.")
      return false;
    }

    if (this.connectionStatus() == ConnectionState.CONNECTING) {
      this.toast.error("IP Address can not be changed while connecting to board.");
      return false;
    }

    this.ipAddressError.set("");
    this.ipAddressSuccess.set("");

    if (!isIPAddressValid(this.boardIPAddress())) {
      this.toast.error("IP Address is not valid.");
      return false;
    }

    if (this.ipService.changeBoardIP(this.boardIPAddress())) {
      this.toast.success(`Target board's IP address changed to <b>'${this.boardIPAddress()}'</b> successfully.`);
    }

    return true;
  }

  protected connectToBoard() {
    if (!this.changeIPAddress())
      return;

    this.connectivityService.connect();
  }
}
