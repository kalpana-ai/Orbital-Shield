import Dashboard from './pages/Dashboard';
import ErrorBoundary from './components/ErrorBoundary';

/**
 * Root application component.
 * Routes will be expanded as more pages are added.
 */
function App() {
  return (
    <ErrorBoundary>
      <Dashboard />
    </ErrorBoundary>
  );
}

export default App;
