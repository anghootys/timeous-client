import {inject, Injectable} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {LocalStorage} from '../local-storage/local-storage';
import {WINDOW} from '../window/window';

export enum ThemeModeState {
  Dark = "dark",
  Light = "light",
}

interface IThemeModeCache {
  mode: ThemeModeState;
}

const THEME_MODE_CACHE_KEY = "theme";

@Injectable({
  providedIn: 'root'
})
export class ThemeMode {
  private rootEl = inject(WINDOW).document.documentElement;
  private localStorageService = inject(LocalStorage);
  private themeMode: BehaviorSubject<ThemeModeState> = new BehaviorSubject<ThemeModeState>(ThemeModeState.Dark);

  constructor() {
    const cachedThemeMode = this.localStorageService.fetch<IThemeModeCache>(THEME_MODE_CACHE_KEY);
    if (cachedThemeMode)
      this.changeThemeModeState(cachedThemeMode.mode);
    else
      this.changeThemeModeState(ThemeModeState.Dark);
  }

  public get mode$() {
    return this.themeMode.asObservable();
  }

  public get mode() {
    return this.themeMode.value;
  }

  public toggleTheme() {
    if (this.themeMode.value === ThemeModeState.Dark)
      this.changeThemeModeState(ThemeModeState.Light);
    else
      this.changeThemeModeState(ThemeModeState.Dark);
  }

  private saveThemeModeState() {
    this.localStorageService.set<IThemeModeCache>(THEME_MODE_CACHE_KEY, {
      mode: this.themeMode.value
    });
  }

  private changeHTMLGlobalThemeStateClass() {
    // rootEl = <html> tag
    this.rootEl.classList.remove(ThemeModeState.Dark, ThemeModeState.Light);
    this.rootEl.classList.add(this.themeMode.value);
  }

  private changeThemeModeState(mode: ThemeModeState) {
    this.themeMode.next(mode);

    this.saveThemeModeState();
    this.changeHTMLGlobalThemeStateClass();
  }
}
