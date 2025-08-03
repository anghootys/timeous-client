import {
  ApplicationRef,
  ComponentRef,
  createComponent,
  inject,
  Injectable,
  Injector,
  RendererFactory2,
  SecurityContext
} from '@angular/core';
import {Toaster} from './toaster';
import {WINDOW} from '../../services/window/window';
import {DomSanitizer} from '@angular/platform-browser';
import {animate} from 'animejs';

export enum ToastType {
  Success = "toaster-success",
  Error = "toaster-error",
  Warning = "toaster-warning",
  Info = "toaster-info"
}

export const TOASTER_TRANSITION_DURATION = 180;

@Injectable({
  providedIn: 'root'
})
export class ToasterService {
  private toasterRef: ComponentRef<Toaster> | null = null;

  private injector = inject(Injector);
  private applicationRef = inject(ApplicationRef);

  private Window = inject(WINDOW);
  private domSanitizer = inject(DomSanitizer);
  private rendererFactory2 = inject(RendererFactory2);

  init() {
    if (!this.toasterRef) {
      this.toasterRef = createComponent<Toaster>(Toaster, {
        environmentInjector: this.applicationRef.injector,
        elementInjector: this.injector
      });

      this.applicationRef.attachView(this.toasterRef.hostView);
      this.Window.document.body.appendChild(this.toasterRef.location.nativeElement);

      this.toasterRef.location.nativeElement.addEventListener("click", this.handleToasterClicked.bind(this))
    }
  }

  success(content: string) {
    this.showToast(ToastType.Success, content, "<svg xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\"><path d=\"m421-449-57-57q-18.8-19-45.4-19-26.6 0-45.6 18.5T254.5-461q.5 27 19.5 45l99 99q20.18 21 48.09 21Q449-296 469-317l213-212q19-18.8 19-44.9 0-26.1-18.84-45.1t-45.5-19Q610-638 591-619L421-449Zm59 415q-92.64 0-174.47-34.6-81.82-34.61-142.07-94.86T68.6-305.53Q34-387.36 34-480q0-92.9 34.66-174.45 34.67-81.55 95.18-141.94 60.51-60.39 142.07-95Q387.48-926 480-926q92.89 0 174.48 34.59 81.59 34.6 141.96 94.97 60.37 60.37 94.97 141.99Q926-572.83 926-479.92q0 92.92-34.61 174.25-34.61 81.32-95 141.83Q736-103.33 654.45-68.66 572.9-34 480-34Z\"/></svg>");
  }

  warning(content: string) {
    this.showToast(ToastType.Warning, content, "<svg xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\"><path d=\"M109-87q-20 0-35.09-9.8Q58.83-106.6 50-122q-9-14-9-32.1 0-18.09 9-35.9l371-640q9-18 25.6-26 16.61-8 33.5-8 16.9 0 33.4 8t25.5 26l371 640q9 17.81 9 35.9 0 18.1-9 32.1-9 15-24 25t-35 10H109Zm371-146q21 0 35.5-14.5T530-283q0-20-14.5-34.5T480-332q-20 0-35 14.5T430-283q0 21 15 35.5t35 14.5Zm0-125q19 0 32-13.5t13-31.5v-101q0-19-13-32t-32-13q-18 0-31.5 13T435-504v101q0 18 13.5 31.5T480-358Z\"/></svg>");
  }

  error(content: string) {
    this.showToast(ToastType.Error, content, "<svg xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\"><path d=\"M479.6-240q31.4 0 52.4-20.6 21-20.59 21-52 0-31.4-20.6-52.9-20.59-21.5-52-21.5-31.4 0-52.4 21.32-21 21.33-21 52.73 0 31.41 20.6 52.18 20.59 20.77 52 20.77Zm.4-199q29 0 48.5-19.5T548-507v-129q0-29-19.5-48.5T480-704q-28 0-48 19.5T412-636v129q0 29 20 48.5t48 19.5Zm0 405q-92.64 0-174.47-34.6-81.82-34.61-142.07-94.86T68.6-305.53Q34-387.36 34-480q0-92.9 34.66-174.45 34.67-81.55 95.02-141.97 60.35-60.41 142.07-95Q387.48-926 480-926q92.89 0 174.43 34.58 81.54 34.59 141.97 95.02 60.43 60.43 95.02 142Q926-572.83 926-479.92q0 92.92-34.58 174.41-34.59 81.48-95 141.83Q736-103.33 654.45-68.66 572.9-34 480-34Z\"/></svg>");
  }

  info(content: string) {
    this.showToast(ToastType.Info, content, "<svg xmlns=\"http://www.w3.org/2000/svg\" height=\"24px\" viewBox=\"0 -960 960 960\" width=\"24px\"><path d=\"M480.28-259q25.1 0 42.41-17.51Q540-294.02 540-319v-141q0-24.98-17.39-42.49T480.42-520q-24.79 0-42.61 17.51Q420-484.98 420-460v141q0 24.98 17.59 42.49Q455.19-259 480.28-259Zm-.46-327q27.68 0 45.93-18.07Q544-622.15 544-649.82q0-27.68-18.07-45.93Q507.85-714 480.18-714q-27.68 0-45.93 18.07Q416-677.85 416-650.18q0 27.68 18.07 45.93Q452.15-586 479.82-586ZM480-34q-92.64 0-174.47-34.6-81.82-34.61-142.07-94.86T68.6-305.53Q34-387.36 34-480q0-92.9 34.66-174.45 34.67-81.55 95.18-141.94 60.51-60.39 142.07-95Q387.48-926 480-926q92.89 0 174.48 34.59 81.59 34.6 141.96 94.97 60.37 60.37 94.97 141.99Q926-572.83 926-479.92q0 92.92-34.61 174.25-34.61 81.32-95 141.83Q736-103.33 654.45-68.66 572.9-34 480-34Z\"/></svg>");
  }

  private showToast(type: ToastType, content: string, svg: string) {
    const renderer2 = this.rendererFactory2.createRenderer(null, null);
    const wrapper = renderer2.createElement("div");
    wrapper.classList.add("toaster", type);
    wrapper.style.transform = "translateX(calc(-100% - 8px))";

    renderer2.setProperty(wrapper, "innerHTML", `<div> <div class="icon"> ${svg} </div> <div class="content"> ${this.domSanitizer.sanitize(SecurityContext.HTML, content)} </div> </div>`);

    this.toasterRef?.location.nativeElement.prepend(wrapper);
    animate(wrapper, {translateX: 0, duration: TOASTER_TRANSITION_DURATION, ease: "in"})

    setTimeout(() => {
      this.removeToast(wrapper);
    }, 3000);
  }

  private handleToasterClicked(e: PointerEvent) {
    let t = e.target as HTMLElement;
    while (t && !t.classList.contains("toaster") && t != this.toasterRef?.location.nativeElement) {
      if (t.parentElement)
        t = t.parentElement;
      else
        return;
    }

    if (t == this.toasterRef?.location.nativeElement)
      return;

    this.removeToast(t);
  }

  private removeToast(t: HTMLElement) {
    animate(t, {translateX: 'calc(-100% - 8px)', duration: TOASTER_TRANSITION_DURATION, ease: "out"})
      .then(() => {
        try {
          this.toasterRef?.location.nativeElement.removeChild(t);
        } catch (e) {
          // it's ok if a wrapper element not found.
        }
      });
  }

}
