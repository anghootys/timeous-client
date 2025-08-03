import {Component, inject, OnDestroy, signal} from '@angular/core';
import {ISchedulerTimer, Scheduler, SyncSchedulerTimerState} from './scheduler-service/scheduler';
import {SubscriptionSafety} from '../../shared/classes/subscription-safety';
import {TimeToTextPipe} from '../../shared/pipes/time-to-text-pipe';
import {IconButton} from '../../shared/components/icon-button/icon-button';
import {TouchService} from '../../shared/services/touch/touch.service';
import {ConnectionState, ConnectivityService} from '../../shared/services/connectivity-service/connectivity-service';
import {NgClass} from '@angular/common';
import {SchedulerApi} from '../../shared/proxy/scheduler.api';
import {ToasterService} from '../../shared/components/toaster/toaster-service';

@Component({
  selector: 'app-scheduler-timer',
  imports: [
    TimeToTextPipe,
    IconButton,
    NgClass
  ],
  templateUrl: './scheduler-timer.html',
  styleUrl: './scheduler-timer.css'
})
export class SchedulerTimer extends SubscriptionSafety implements OnDestroy {
  protected isEditMode = signal<boolean>(false);

  private schedulerService = inject(Scheduler);
  protected schedulerTimer = signal<ISchedulerTimer>(this.schedulerService.timer);
  protected syncStatus = signal<SyncSchedulerTimerState>(this.schedulerService.syncStatus);
  private lastTimerSnapshot = signal<ISchedulerTimer>(this.schedulerService.timer);
  private schedulerTimerSnapshot = this.schedulerService.timer;
  private touchService = inject(TouchService);

  private schedulerAPI = inject(SchedulerApi);

  private connectivityService = inject(ConnectivityService);
  private connectionStatus = signal<ConnectionState>(this.connectivityService.status);

  private toast = inject(ToasterService);

  constructor() {
    super();

    this.registerSubscription(this.schedulerService.timer$.subscribe(timer => this.schedulerTimer.set(timer)));
    this.registerSubscription(this.schedulerService.syncStatus$.subscribe(syncStatus => () => {
      if (syncStatus === SyncSchedulerTimerState.IDLE && this.syncStatus() === SyncSchedulerTimerState.SYNCING) {
        this.isEditMode.set(false);
      }
      this.syncStatus.set(syncStatus);
    }));
    this.registerSubscription(this.connectivityService.status$.subscribe(status => {
      if (status === ConnectionState.CONNECTED && this.connectionStatus() !== ConnectionState.CONNECTED) {
        this.updateSchedulerTimer();
      }
      this.connectionStatus.set(status);
    }));
  }

  protected updateSchedulerTimer() {
    this.registerSubscription(this.schedulerAPI.getSchedulerTimer().subscribe(schedulerTimer => this.schedulerTimer.set({
      hour: +schedulerTimer.time.split(":")[0],
      minute: +schedulerTimer.time.split(":")[1]
    })));
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }

  protected syncScheduler() {
    if (this.connectivityService.status != ConnectionState.CONNECTED) {
      this.toast.error("You are not connected to the board");
      return;
    }

    this.schedulerService.syncToBoard(this.schedulerTimer());
  }

  protected handleTouchStart(e: TouchEvent) {
    this.schedulerTimerSnapshot = this.schedulerTimer();
    this.touchService.startTouch(e);
  }

  protected enterEditMode() {
    this.isEditMode.set(true);
    this.lastTimerSnapshot.set(this.schedulerTimer());
  }

  protected cancelEditMode() {
    if (this.syncStatus() == SyncSchedulerTimerState.SYNCING)
      return;

    this.isEditMode.set(false);
    this.schedulerTimer.set(this.lastTimerSnapshot());
  }

  protected changeHourOnTouch(e: TouchEvent) {
    e.preventDefault();

    const {diff} = this.touchService.getTouchStats(e);

    let h = this.schedulerTimerSnapshot.hour;
    h += Math.floor(diff.Y / 40);

    if (h <= -1)
      h += 24;
    else if (h >= 24)
      h -= 24;

    this.schedulerTimer.update(x => ({...x, hour: h}));
  }

  protected changeMinuteOnTouch(e: TouchEvent) {
    e.preventDefault();

    const {diff} = this.touchService.getTouchStats(e);

    let m = this.schedulerTimerSnapshot.minute;
    m += Math.floor(diff.Y / 40);

    if (m <= -1)
      m += 60;
    else if (m >= 60)
      m -= 60;

    this.schedulerTimer.update(x => ({...x, minute: m}));
  }

  protected readonly SyncSchedulerTimerState = SyncSchedulerTimerState;
}
