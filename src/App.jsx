import { Route, Routes } from 'react-router-dom';

import Layout from './components/layout/Layout';
import useScrollOnNavigate from './hooks/useScrollOnNavigate';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  useScrollOnNavigate();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;