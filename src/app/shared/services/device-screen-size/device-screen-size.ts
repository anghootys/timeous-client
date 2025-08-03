import {inject, Injectable, signal, WritableSignal} from '@angular/core';
import {WINDOW} from '../window/window';
import {BehaviorSubject, Observable} from 'rxjs';

export const MOBILE_DEVICE_MAX_SCREEN_WIDTH = 768;

@Injectable({
  providedIn: 'root'
})
export class DeviceScreenSize {
  private deviceWidth$: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  private window = inject(WINDOW);

  private updateDeviceWidth() {
    this.deviceWidth$.next(this.window.screen.availWidth);
  }

  constructor() {
    this.updateDeviceWidth();
    this.window.addEventListener("resize", this.updateDeviceWidth.bind(this));
  }

  public get width$(): Observable<number> {
    return this.deviceWidth$.asObservable();
  }

  public get width(): number {
    return this.deviceWidth$.value;
  }

  public get isMobile(): boolean {
    return this.width <= MOBILE_DEVICE_MAX_SCREEN_WIDTH;
  }
}
