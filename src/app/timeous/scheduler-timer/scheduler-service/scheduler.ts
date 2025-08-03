import {inject, Injectable} from '@angular/core';
import {BehaviorSubject, catchError, of, tap} from 'rxjs';
import {SchedulerApi} from '../../../shared/proxy/scheduler.api';
import {ToasterService} from '../../../shared/components/toaster/toaster-service';

export interface ISchedulerTimer {
  hour: number;
  minute: number;
}

export enum SyncSchedulerTimerState {
  IDLE = "idle",
  SYNCING = "syncing",
}

@Injectable({
  providedIn: 'root'
})
export class Scheduler {
  private schedulerTimer: BehaviorSubject<ISchedulerTimer> = new BehaviorSubject<ISchedulerTimer>({hour: 0, minute: 0});
  private syncSchedulerStatus = new BehaviorSubject<SyncSchedulerTimerState>(SyncSchedulerTimerState.IDLE);
  private schedulerAPI = inject(SchedulerApi);
  private toast = inject(ToasterService);

  public get isSyncing() {
    return this.syncStatus === SyncSchedulerTimerState.SYNCING;
  }

  public get syncStatus(): SyncSchedulerTimerState {
    return this.syncSchedulerStatus.value;
  }

  public get syncStatus$() {
    return this.syncSchedulerStatus.asObservable();
  }

  public get timer$() {
    return this.schedulerTimer.asObservable();
  }

  public get timer() {
    return this.schedulerTimer.value;
  }

  static isTimerEqualTo(t1: ISchedulerTimer, t2: ISchedulerTimer) {
    return (t1.hour == t2.hour) && (t1.minute == t2.minute);
  }

  public syncToBoard(newSchedulerTimer: ISchedulerTimer) {
    if (this.isSyncing)
      return;

    if (this.isNewTimerSame(newSchedulerTimer))
      return;

    this.syncSchedulerStatus.next(SyncSchedulerTimerState.SYNCING);
    this.schedulerAPI.schedule({
      time: `${newSchedulerTimer.hour.toString().padStart(2, '0')}:${newSchedulerTimer.minute.toString().padStart(2, '0')}`,
    })
      .pipe(
        catchError(() => of(false))
      )
      .subscribe((res: unknown | false) => {
        if (res === false) {
          this.toast.error("Could not sync scheduler timer.");
        } else {
          this.toast.success("Scheduler timer synced successfully.");
        }

        this.syncSchedulerStatus.next(SyncSchedulerTimerState.IDLE);
      });
  }

  isNewTimerSame(newTimer: ISchedulerTimer) {
    return Scheduler.isTimerEqualTo(this.timer, newTimer);
  }
}
