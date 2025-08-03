import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Timeous } from './timeous';

describe('Timeous', () => {
  let component: Timeous;
  let fixture: ComponentFixture<Timeous>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Timeous]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Timeous);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
