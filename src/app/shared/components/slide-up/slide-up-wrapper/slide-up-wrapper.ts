import {
  AfterViewInit,
  Component,
  ComponentRef,
  contentChild,
  inject,
  input, model,
  TemplateRef,
  viewChild
} from '@angular/core';
import {SlideUpService} from '../slide-up-service';
import {toObservable} from '@angular/core/rxjs-interop';

@Component({
  selector: 'slide-up-wrapper',
  imports: [],
  templateUrl: './slide-up-wrapper.html',
  styleUrl: './slide-up-wrapper.css'
})
export class SlideUpWrapper {
  public isOpen = model.required<boolean>();

  private slideUpService = inject(SlideUpService);
  private containerRef = contentChild<TemplateRef<any>>("content");

  constructor() {
    toObservable(this.isOpen).subscribe((state) => {
      if (state) {
        this.slideUpService.slide(this.containerRef()!);
        this.isOpen.set(false);
      }
    })
  }
}
