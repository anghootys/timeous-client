import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnectivitySettings } from './connectivity-settings';

describe('ConnectivitySettings', () => {
  let component: ConnectivitySettings;
  let fixture: ComponentFixture<ConnectivitySettings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConnectivitySettings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConnectivitySettings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
