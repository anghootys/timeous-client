import {Injectable, signal, WritableSignal} from '@angular/core';

interface ITouchSnapshot {
  X: number;
  Y: number;
}

export interface ITouchDirection {
  top: boolean;
  bottom: boolean;
  left: boolean;
  right: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TouchService {
  // note: touch service supports only one finger touch!!!
  private initTouchRecord: WritableSignal<ITouchSnapshot> = signal<ITouchSnapshot>({X: 0, Y: 0});
  private lastTouchRecord: WritableSignal<ITouchSnapshot> = signal<ITouchSnapshot>({X: 0, Y: 0});
  private touchCountRecord: WritableSignal<ITouchSnapshot> = signal<ITouchSnapshot>({X: 0, Y: 0});

  static createTouchSnapshot(e: Touch): ITouchSnapshot {
    return {
      X: e.clientX,
      Y: e.clientY
    }
  }

  public startTouch(e: TouchEvent) {
    this.resetTouchRecord(e.touches[0]);
    this.resetTouchCountRecord();
  }

  public getTouchStats(e: TouchEvent): { direction: ITouchDirection, count: ITouchSnapshot, diff: ITouchSnapshot } {
    const snap = TouchService.createTouchSnapshot(e.touches[0]);

    let touchStats: ITouchDirection = {
      top: false,
      bottom: false,
      left: false,
      right: false
    };

    if (this.touchDiffOnXAxis(snap) > 0) {
      touchStats.left = true;
    } else {
      touchStats.right = true;
    }

    if (this.touchDiffOnYAxis(snap) > 0) {
      touchStats.top = true;
    } else {
      touchStats.bottom = true;
    }

    const totalDiffStat: ITouchSnapshot = {
      X: this.totalDiffOnXAxis(snap),
      Y: this.totalDiffOnYAxis(snap)
    }

    this.updateTouchSnapshot(TouchService.createTouchSnapshot(e.touches[0]), touchStats);

    return {direction: touchStats, count: this.touchCountRecord(), diff: totalDiffStat};
  }

  private resetTouchRecord(touch: Touch) {
    const snap = TouchService.createTouchSnapshot(touch);
    this.initTouchRecord.set(snap);
    this.lastTouchRecord.set(snap);
  }

  private resetTouchCountRecord() {
    this.touchCountRecord.set({X: 0, Y: 0});
  }

  private totalDiffOnXAxis(snap: ITouchSnapshot) {
    return this.initTouchRecord().X - snap.X;
  }

  private totalDiffOnYAxis(snap: ITouchSnapshot) {
    return this.initTouchRecord().Y - snap.Y;
  }

  private touchDiffOnXAxis(snap: ITouchSnapshot) {
    return this.lastTouchRecord().X - snap.X;
  }

  private touchDiffOnYAxis(snap: ITouchSnapshot) {
    return this.lastTouchRecord().Y - snap.Y;
  }

  private updateTouchSnapshot(snap: ITouchSnapshot, stats: ITouchDirection) {
    this.lastTouchRecord.set(snap);

    let x = this.touchCountRecord();

    if (stats.left) {
      x = {...x, X: x.X - 1};
    } else {
      x = {...x, X: x.X + 1};
    }

    if (stats.bottom) {
      x = {...x, Y: x.Y - 1};
    } else {
      x = {...x, Y: x.Y + 1};
    }

    this.touchCountRecord.set(x);
  }
}
