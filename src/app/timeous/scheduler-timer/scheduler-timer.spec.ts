import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchedulerTimer } from './scheduler-timer';

describe('SchedulerTimer', () => {
  let component: SchedulerTimer;
  let fixture: ComponentFixture<SchedulerTimer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchedulerTimer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SchedulerTimer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
