import {Component, inject, OnDestroy, signal} from '@angular/core';
import {ThemeMode, ThemeModeState} from '../../shared/services/theme-mode/theme-mode';
import {SubscriptionSafety} from '../../shared/classes/subscription-safety';

@Component({
  selector: 'app-theme-mode',
  imports: [],
  templateUrl: './theme-mode-view.component.html',
  styleUrl: './theme-mode-view.component.css'
})
export class ThemeModeView extends SubscriptionSafety implements OnDestroy {
  private themeModeService = inject(ThemeMode);
  protected theme = signal<ThemeModeState>(this.themeModeService.mode);
  protected readonly ThemeModeState = ThemeModeState;

  constructor() {
    super();

    this.registerSubscription(
      this.themeModeService.mode$.subscribe(mode => this.theme.set(mode))
    );
  }

  protected toggleThemeModeState() {
    this.themeModeService.toggleTheme();
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }
}
