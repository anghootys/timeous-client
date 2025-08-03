import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RtcTime } from './rtc-time';

describe('RtcTime', () => {
  let component: RtcTime;
  let fixture: ComponentFixture<RtcTime>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RtcTime]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RtcTime);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
