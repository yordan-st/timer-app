import { Container, token } from "brandi";
import { DashboardViewModel } from "./view-models/Dashboard.viewModel";
import { TimerViewModel } from "./view-models/Timer.viewModel";
import { TimerStore } from "./stores/Timer.store";

// Read the docs at https://brandi.js.org/reference/container

// With the token you register the viewmodels or stores
export const TOKENS = {
  dashboardVM: token<DashboardViewModel>("DashboardViewModel"),
  timerVM: token<TimerViewModel>("TimerViewModel"),
  timerStore: token<TimerStore>("TimerStore"),
};

// create an empty container
export const appContainer = new Container();
export const timerContainer = new Container();

// register and bind the store to the container as a dependency
timerContainer
  .bind(TOKENS.timerVM)
  .toInstance(TimerViewModel)
  .inContainerScope();

timerContainer
  .bind(TOKENS.timerStore)
  .toInstance(TimerStore)
  .inContainerScope();

appContainer
  .bind(TOKENS.dashboardVM)
  .toInstance(DashboardViewModel)
  .inContainerScope();

appContainer.bind(TOKENS.timerStore).toInstance(TimerStore).inContainerScope();
