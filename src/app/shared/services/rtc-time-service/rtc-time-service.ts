import {inject, Injectable, OnDestroy, signal} from '@angular/core';
import {ITimeDTO, TimeApi} from '../../proxy/time.api';
import {BehaviorSubject, catchError, interval, NEVER, of, switchMap} from 'rxjs';
import {ConnectionState, ConnectivityService} from '../connectivity-service/connectivity-service';
import {SubscriptionSafety} from '../../classes/subscription-safety';

export interface IRTCTime {
  date: string;
  time: string;
}

@Injectable({
  providedIn: 'root'
})
export class RtcTimeService extends SubscriptionSafety implements OnDestroy {
  private rtcTimeAPI = inject(TimeApi);
  private rtcTime = new BehaviorSubject<IRTCTime>({date: "", time: ""});

  private connectivityService = inject(ConnectivityService);
  private connectionState = signal<ConnectionState>(this.connectivityService.status);

  constructor() {
    super();
    this.registerSubscription(this.connectivityService.status$.subscribe(state => this.connectionState.set(state)));

    const sync$ = interval(1000)
      .pipe(
        switchMap(() => this.connectionState() === ConnectionState.CONNECTED ? of(this.sync()) : NEVER)
      );

    this.registerSubscription(sync$.subscribe());
  }

  public get time() {
    return this.rtcTime.value;
  }

  public get time$() {
    return this.rtcTime.asObservable();
  }

  public sync() {
    this.rtcTimeAPI
      .getTime()
      .pipe(
        catchError(() => of(false))
      )
      .subscribe((res) => {
        if (res === false)
          return;

        const [date, time] = (res as ITimeDTO).time.split(" ");

        if (!date || !time)
          return;

        this.rtcTime.next({
          date, time
        });
      });
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }
}
