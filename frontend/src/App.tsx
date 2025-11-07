import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './components/dark-mode/provider';
import { ModeToggle } from './components/dark-mode/toggle';
import { AppRoutes } from './Routes';

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ModeToggle />
        <AppRoutes />
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;