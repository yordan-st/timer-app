import { observer } from 'mobx-react-lite';
import Button from './Button.tsx';
import type { TimerViewModel } from '../view-models/Timer.viewModel.ts';

type TimerProps = {
  vm: TimerViewModel;
};

export const Timer = observer(({ vm }: TimerProps) => {
  // here you inject the dependency trough the injection hooks
  // you 'connect' this component with an observable store
  // anytime something change in the class store, component will re-render

  return (
    <>
      <div>
        <div>
          <label htmlFor="minutes">{vm.minutes} minutes</label>
          <input
            type="number"
            placeholder="minutes"
            value={vm.minutes}
            onChange={(e) => {
              vm.setMinutes(Number(e.target.value));
            }}
          />
        </div>
        <div>
          <label htmlFor="seconds">{vm.seconds} seconds</label>
          <input
            type="number"
            placeholder="seconds"
            value={vm.seconds}
            onChange={(e) => {
              vm.setSeconds(Number(e.target.value));
            }}
          />
        </div>
        <div>
          <Button onClick={vm.toggleRunning}>
            {vm.status ? 'Stop' : 'Start'}
          </Button>
          <Button onClick={vm.resetTimer}>Reset</Button>
        </div>
      </div>
    </>
  );
});
