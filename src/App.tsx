import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import CommanderPage from './pages/CommanderPage';
import ReserverPage from './pages/ReserverPage';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/commander" element={<CommanderPage />} />
        <Route path="/reserver" element={<ReserverPage />} />
      </Route>
    </Routes>
  );
}
