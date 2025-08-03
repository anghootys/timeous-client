import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoMobile } from './no-mobile';

describe('NoMobile', () => {
  let component: NoMobile;
  let fixture: ComponentFixture<NoMobile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoMobile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoMobile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
