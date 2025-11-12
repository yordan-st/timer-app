import type { ReactNode } from 'react';

interface TimerWrapperProps {
  children: ReactNode;
}

export default function TimerWrapper({ children }: TimerWrapperProps) {
  return <div>{children}</div>;
}
