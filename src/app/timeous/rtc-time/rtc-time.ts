import {Component, computed, inject, OnDestroy, signal} from '@angular/core';
import {IRTCTime, RtcTimeService} from '../../shared/services/rtc-time-service/rtc-time-service';
import {SubscriptionSafety} from '../../shared/classes/subscription-safety';

@Component({
  selector: 'app-rtc-time',
  imports: [],
  templateUrl: './rtc-time.html',
  styleUrl: './rtc-time.css'
})
export class RtcTime extends SubscriptionSafety implements OnDestroy {
  private rtcTimeService = inject(RtcTimeService);
  protected rtcTime = signal<IRTCTime>(this.rtcTimeService.time);

  private rtcTimeSplit = computed(() => this.rtcTime()?.time.split(":") || ["", "", ""]);
  protected hour = computed(() => this.rtcTimeSplit()[0] || "00");
  protected minute = computed(() => this.rtcTimeSplit()[1] || "00");
  protected second = computed(() => this.rtcTimeSplit()[2] || "00");

  constructor() {
    super();

    this.registerSubscription(
      this.rtcTimeService.time$.subscribe(time => this.rtcTime.set(time))
    );
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }
}
