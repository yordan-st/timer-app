import { createInjectionHooks } from 'brandi-react';
import { TOKENS } from '../container';

// here you create the hooks from which you inject the dependency into a component

export const [useDashboardVM] = createInjectionHooks(TOKENS.dashboardVM);

export const [useTimerVM] = createInjectionHooks(TOKENS.timerVM);

export const [useTimerStore] = createInjectionHooks(TOKENS.timerStore);
