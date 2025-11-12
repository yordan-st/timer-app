import { observer } from 'mobx-react-lite';
import { useDashboardVM, useTimerStore } from '../hooks/injection-hooks';
import { Timer } from './Timer';
import TimerWrapper from './TimerWrapper.tsx';
import './Dashboard.css';
import { ContainerProvider } from 'brandi-react';
import { timerContainer } from '.././container';
import Button from './Button.tsx';

export const Dashboard = observer(function Dashboard() {
  const vm = useDashboardVM();
  const timerStore = useTimerStore();

  return (
    <ContainerProvider container={timerContainer}>
      <div className="dashboard">
        <ul>
          {vm.items.map((item) => {
            const timerVM = timerStore.getTimer(item.id);
            return (
              <TimerWrapper key={item.id}>
                <Timer vm={timerVM} />
                <Button
                  onClick={() => {
                    vm.onRemoveClick(item.id);
                    timerStore.removeTimer(item.id);
                  }}
                >
                  Delete
                </Button>
              </TimerWrapper>
            );
          })}
        </ul>
        <button onClick={vm.onAddClick}>Add timer</button>
      </div>
    </ContainerProvider>
  );
});
