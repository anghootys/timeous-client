import {AfterViewInit, Component, inject, OnDestroy, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {DeviceScreenSize} from './shared/services/device-screen-size/device-screen-size';
import {SubscriptionSafety} from './shared/classes/subscription-safety';
import {NoMobile} from './no-mobile/no-mobile';
import {Timeous} from './timeous/timeous';

@Component({
  selector: 'app-root',
  imports: [NoMobile, Timeous],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App extends SubscriptionSafety implements OnDestroy {
  private readonly deviceScreenSizeService = inject(DeviceScreenSize);
  protected isMobile = signal<boolean>(false);

  constructor() {
    super();

    this.registerSubscription(
      this.deviceScreenSizeService.width$
        .subscribe(_ => this.isMobile.set(this.deviceScreenSizeService.isMobile))
    );
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }
}
