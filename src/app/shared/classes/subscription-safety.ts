import {Subscription} from 'rxjs';

export class SubscriptionSafety {
  private subscriptions: Subscription[] = [];

  protected registerSubscription(...subscriptions: Subscription[]) {
    this.subscriptions.push(...subscriptions);
  }

  protected unsubscribeSubscriptions() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }
}
