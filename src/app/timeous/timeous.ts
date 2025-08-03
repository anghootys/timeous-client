import { Component } from '@angular/core';
import {ConnectionStatus} from './connection-status/connection-status';
import {Header} from './header/header';
import {MainContainer} from './main-container/main-container';
import {SectionContainer} from './main-container/section-container/section-container';
import {SchedulerTimer} from './scheduler-timer/scheduler-timer';
import {RtcTime} from './rtc-time/rtc-time';
import {Dashboard} from './dashboard/dashboard';

@Component({
  selector: 'app-timeous',
  imports: [
    ConnectionStatus,
    Header,
    MainContainer,
    SectionContainer,
    SchedulerTimer,
    RtcTime,
    Dashboard
  ],
  templateUrl: './timeous.html',
  styleUrl: './timeous.css'
})
export class Timeous {

}
