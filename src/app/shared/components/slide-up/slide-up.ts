import {AfterViewInit, Component, computed, ElementRef, inject, signal, viewChild} from '@angular/core';
import {WINDOW} from '../../services/window/window';
import {NgStyle} from '@angular/common';
import {SLIDE_UP_TRANSITION_DURATION, SlideUpService} from './slide-up-service';
import {animate} from 'animejs';

@Component({
  selector: 'slide-up',
  imports: [
    NgStyle
  ],
  templateUrl: './slide-up.html',
  styleUrl: './slide-up.css'
})
export class SlideUp implements AfterViewInit {
  public isOpen = signal<boolean>(false);
  protected blurValue = computed(() => 10 - (-1) * this.sliderPosition() * 0.015);
  private sliderRef = viewChild<ElementRef>('slider');
  private blurBackRef = viewChild<ElementRef>('blurBack');
  private deviceHeight = inject(WINDOW).screen.availHeight;
  protected sliderPosition = signal<number>(-this.deviceHeight);
  private slideUpService = inject(SlideUpService);

  private touchOffset = signal<number>(0);

  ngAfterViewInit() {
    this.moveSlideToIdle();
  }

  protected getBlurValue(desiredSliderPosition: number) {
    return 10 - (-1) * desiredSliderPosition * 0.015;
  }

  protected handleSliderTouch(e: TouchEvent) {
    this.touchOffset.set(e.touches[0].clientY + this.sliderPosition())
  }

  protected moveSliderOnTouch(e: TouchEvent) {
    e.preventDefault();
    console.log(this.touchOffset());
    this.sliderPosition.set(Math.min(-e.touches[0].clientY + this.touchOffset(), 0));
  }

  protected closeSlideUp() {
    animate(this.blurBackRef()!.nativeElement, {
      'backdrop-filter': `blur(0px)`,
      duration: SLIDE_UP_TRANSITION_DURATION,
    });
    animate(this.sliderRef()!.nativeElement, {
      bottom: `${-this.deviceHeight}px`,
      duration: SLIDE_UP_TRANSITION_DURATION
    })
      .then(() => {
        this.slideUpService.close();
      });
  }

  protected changeSlideState() {
    if (Math.abs(this.sliderPosition()) < this.deviceHeight / 3)
      this.moveSlideToTop();
    else if (Math.abs(this.sliderPosition()) < 2 * this.deviceHeight / 3)
      this.moveSlideToIdle();
    else
      this.closeSlideUp();
  }

  private moveSlideToTop() {
    animate(this.sliderRef()!.nativeElement, {bottom: '0px', duration: SLIDE_UP_TRANSITION_DURATION})
      .then(() => {
        this.sliderPosition.set(0);
      });
  }

  private moveSlideToIdle() {
    animate(this.blurBackRef()!.nativeElement, {
      'backdrop-filter': `blur(${this.getBlurValue(-this.deviceHeight / 2)}px)`,
      duration: SLIDE_UP_TRANSITION_DURATION,
    });
    animate(this.sliderRef()!.nativeElement, {
      bottom: `${-this.deviceHeight / 2}px`,
      duration: SLIDE_UP_TRANSITION_DURATION,
    })
      .then(() => {
        this.sliderPosition.set(-this.deviceHeight / 2);
      });
  }
}
