import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlideUp } from './slide-up';

describe('SlideUp', () => {
  let component: SlideUp;
  let fixture: ComponentFixture<SlideUp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlideUp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlideUp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
