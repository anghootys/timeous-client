import {DOCUMENT, inject, InjectionToken} from '@angular/core';

export const WINDOW = new InjectionToken<Window>(
  "Global Window Object",
  {
    providedIn: "root",
    factory: () => {
      const windowRef = inject(DOCUMENT).defaultView;
      if (!windowRef) {
        throw new Error("Window Object is not defined. This program should be ran in a browser environment.");
      }

      return windowRef;
    }
  }
)
