import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlideUpWrapper } from './slide-up-wrapper';

describe('SlideUpWrapper', () => {
  let component: SlideUpWrapper;
  let fixture: ComponentFixture<SlideUpWrapper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlideUpWrapper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SlideUpWrapper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
