import {inject, Injectable, OnDestroy, signal} from '@angular/core';
import {IpService} from '../services/ip-service/ip-service';
import {SubscriptionSafety} from '../classes/subscription-safety';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Proxy extends SubscriptionSafety implements OnDestroy {
  protected httpClient = inject(HttpClient);
  private ipService = inject(IpService);
  protected baseURL = signal<string>(this.ipService.boardIP);

  constructor() {
    super();

    this.registerSubscription(
      this.ipService.boardIP$.subscribe(ip => this.baseURL.set(ip))
    );
  }

  ngOnDestroy() {
    this.unsubscribeSubscriptions();
  }

  protected apiURL(path: string) {
    return `http://${this.baseURL()}/${path}`;
  }
}
