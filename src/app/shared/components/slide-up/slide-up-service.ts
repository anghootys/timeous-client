import {
  ApplicationRef,
  ComponentRef,
  createComponent, EmbeddedViewRef,
  inject,
  Injectable,
  Injector,
  signal,
  TemplateRef
} from '@angular/core';
import {SlideUp} from './slide-up';
import {WINDOW} from '../../services/window/window';

export const SLIDE_UP_TRANSITION_DURATION = 300;

@Injectable({
  providedIn: 'root'
})
export class SlideUpService {
  private slideUpRef: ComponentRef<SlideUp> | null = null;

  private injector = inject(Injector);
  private applicationRef = inject(ApplicationRef);

  private Window = inject(WINDOW);

  private templateViewRef = signal<EmbeddedViewRef<any> | null>(null);

  public slide(template: TemplateRef<any>) {
    if (!this.slideUpRef) {
      this.slideUpRef = createComponent<SlideUp>(SlideUp, {
        environmentInjector: this.applicationRef.injector,
        elementInjector: this.injector
      });

      this.slideUpRef.instance.isOpen.set(true);

      this.applicationRef.attachView(this.slideUpRef.hostView);
      this.Window.document.body.appendChild(this.slideUpRef.location.nativeElement);

    }

    const templateViewRef = template.createEmbeddedView(null);
    this.applicationRef.attachView(templateViewRef);
    const container = this.slideUpRef.location.nativeElement.querySelector(".locator") as HTMLElement;
    templateViewRef.rootNodes.forEach(n => container.appendChild(n));
    this.templateViewRef.set(templateViewRef);
  }

  public close() {
    if (!this.slideUpRef) return;

    this.templateViewRef()?.destroy();
    this.templateViewRef.set(null);

    this.slideUpRef.instance.isOpen.set(false);

    this.applicationRef.detachView(this.slideUpRef!.hostView);
    this.slideUpRef!.destroy();
    this.slideUpRef = null;
  }
}
