import { HttpInterceptorFn } from '@angular/common/http';
import {inject} from '@angular/core';
import {TimerService} from '../services/time-service/timer-service';

export const rtcTimeSyncInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req.clone({
    setHeaders: {
      "X-TIME": inject(TimerService).currentISO8601
    }
  }));
};
