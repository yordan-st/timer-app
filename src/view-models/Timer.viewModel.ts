import { makeAutoObservable } from 'mobx';

export class TimerViewModel {
  minutes = 1;
  seconds = 0;
  isRunning = false;
  reset = false;
  delete = false;

  constructor() {
    makeAutoObservable(this);
  }

  setMinutes(minutes: number) {
    this.minutes = minutes;
  }
  setSeconds(seconds: number) {
    this.seconds = seconds;
  }
  resetTimer = () => {
    this.minutes = 1;
    this.seconds = 0;
  }

  toggleRunning = (): void => {
    this.isRunning = !this.isRunning;
    console.log(`Timer is now ${this.isRunning ? 'running' : 'stopped'}`);
  };

  get status(): boolean {
    return this.isRunning;
  }
}
