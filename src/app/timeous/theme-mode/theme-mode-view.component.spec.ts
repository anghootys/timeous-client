import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeModeView } from './theme-mode-view.component';

describe('ThemeMode', () => {
  let component: ThemeModeView;
  let fixture: ComponentFixture<ThemeModeView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeModeView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThemeModeView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
