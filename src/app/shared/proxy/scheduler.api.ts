import {Injectable} from '@angular/core';
import {Proxy} from './proxy';

export interface ISchedulerTimerDTO {
  time: string;
};

@Injectable({
  providedIn: 'root'
})
export class SchedulerApi extends Proxy {
  constructor() {
    super();
  }

  public getSchedulerTimer() {
    return this.httpClient.get<ISchedulerTimerDTO>(this.apiURL("scheduler_timer"));
  }

  public schedule(schedulerTimer: ISchedulerTimerDTO) {
    return this.httpClient.post<unknown>(this.apiURL("schedule"), schedulerTimer);
  }
}
