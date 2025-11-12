// TimerStore.ts
import { makeAutoObservable } from 'mobx';
import { TimerViewModel } from '../view-models/Timer.viewModel';

export class TimerStore {
  timers = new Map<string, TimerViewModel>();

  constructor() {
    makeAutoObservable(this);
  }

  getTimer(id: string): TimerViewModel {
    if (!this.timers.has(id)) {
      this.timers.set(id, new TimerViewModel());
    }
    return this.timers.get(id)!;
  }

  removeTimer(id: string) {
    this.timers.delete(id);
  }
}
