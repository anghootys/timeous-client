import {inject, Injectable} from '@angular/core';
import {WINDOW} from '../window/window';

@Injectable({
  providedIn: 'root'
})
export class LocalStorage {
  private Window = inject(WINDOW);
  private readonly localStorage: Storage;

  constructor() {
    this.localStorage = this.Window.localStorage;
  }

  public fetch<T>(key: string): T | null {
    if (!this.localStorage) {

      return null;
    }

    const x = this.Window.localStorage.getItem(key);

    if (x) {
      return JSON.parse(x) as T;
    } else {
      return null;
    }
  }

  public set<T>(key: string, value: T): void {
    this.localStorage.setItem(key, JSON.stringify(value));
  }
}
