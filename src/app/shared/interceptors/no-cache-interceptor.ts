import {HttpInterceptorFn} from '@angular/common/http';
import {inject} from '@angular/core';
import {IpService} from '../services/ip-service/ip-service';

export const noCacheInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req.clone({
    cache: req.url.includes(inject(IpService).boardIP) ? "no-cache" : "default"
  }));
};
