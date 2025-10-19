import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useEffect } from 'react';
import { theme } from './theme/theme';
import AppRouter from './router/AppRouter';
import { ExamProvider } from './contexts/ExamContext';
import { migrateFromLocalStorage } from './utils/indexedDB';

function App() {
  // localStorageからIndexedDBへのデータ移行
  useEffect(() => {
    migrateFromLocalStorage().catch(console.error);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ExamProvider>
        <AppRouter />
      </ExamProvider>
    </ThemeProvider>
  );
}

export default App;
