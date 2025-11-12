import { observer } from "mobx-react-lite";
import { useDashboardVM, useTimerStore } from "../hooks/injection-hooks";
import { Timer } from "./Timer";
import TimerWrapper from "./TimerWrapper.tsx";
import "./Dashboard.css";
import Button from "./Button.tsx";

export const Dashboard = observer(function Dashboard() {
  const vm = useDashboardVM();
  const timerStore = useTimerStore();

  return (
    <div className="dashboard">
      <ul>
        {vm.items.map((item) => {
          const timerVM = timerStore.getTimer(item.id);
          return (
            <li key={item.id}>
              <TimerWrapper>
                <Timer vm={timerVM} />
                <Button
                  className="delete-button"
                  onClick={() => {
                    vm.onRemoveClick(item.id);
                    timerStore.removeTimer(item.id);
                  }}
                >
                  Delete
                </Button>
              </TimerWrapper>
            </li>
          );
        })}
      </ul>
      <button className="add-timer-button" onClick={vm.onAddClick}>
        Add timer
      </button>
    </div>
  );
});
