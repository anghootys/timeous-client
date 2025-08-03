import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardBox } from './dashboard-box';

describe('DashboardBox', () => {
  let component: DashboardBox;
  let fixture: ComponentFixture<DashboardBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardBox]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardBox);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
