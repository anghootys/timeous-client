import {
  ApplicationConfig, inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection, isDevMode
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient, withFetch, withInterceptors, withNoXsrfProtection} from '@angular/common/http';
import {rtcTimeSyncInterceptor} from './shared/interceptors/rtc-time-sync-interceptor';
import {noCacheInterceptor} from './shared/interceptors/no-cache-interceptor';
import {ToasterService} from './shared/components/toaster/toaster-service';
import { provideServiceWorker } from '@angular/service-worker';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([noCacheInterceptor, rtcTimeSyncInterceptor]),
      withNoXsrfProtection(),
      withFetch()
    ),
    provideAppInitializer(() => inject(ToasterService).init()),
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes), provideServiceWorker('ngsw-worker.js', {
            enabled: !isDevMode(),
            registrationStrategy: 'registerWhenStable:30000'
          })
  ]
};
