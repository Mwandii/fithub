import { Route, Routes } from 'react-router-dom';

import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import useScrollOnNavigate from './hooks/useScrollOnNavigate';

function App() {
  useScrollOnNavigate();

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
      </Route>
    </Routes>
  );
}

export default App;