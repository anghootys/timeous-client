import {Component, signal} from '@angular/core';
import {ConnectionStatus} from '../connection-status/connection-status';
import {ThemeModeView} from '../theme-mode/theme-mode-view.component';
import {Brand} from './brand/brand';
import {SlideUpWrapper} from '../../shared/components/slide-up/slide-up-wrapper/slide-up-wrapper';
import {IconButton} from '../../shared/components/icon-button/icon-button';
import {ConnectivitySettings} from './connectivity-settings/connectivity-settings';

@Component({
  selector: 'app-header',
  imports: [
    ConnectionStatus,
    ThemeModeView,
    Brand,
    SlideUpWrapper,
    IconButton,
    ConnectivitySettings
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  isSettingsOpen = signal<boolean>(false);

  protected openSettingsMenu() {
    this.isSettingsOpen.set(true);
  }
}
