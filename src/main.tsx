import { createRoot } from 'react-dom/client';
import './index.css';
import { ContainerProvider } from 'brandi-react';
import { Dashboard } from './components/Dashboard';
import { appContainer } from './container';

function App() {
  return (
    <ContainerProvider container={appContainer}>
      <Dashboard />
    </ContainerProvider>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
