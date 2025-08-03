import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TimerService {
  public get currentISO8601() {
    const now = new Date();

    return `${now.getFullYear()}-${now.getMonth().toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}T${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '00')}`;
  }
}
