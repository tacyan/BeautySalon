import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Concept from './pages/Concept';
import Menu from './pages/Menu';
import Results from './pages/Results';
import Reservation from './pages/Reservation';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="concept" element={<Concept />} />
          <Route path="menu" element={<Menu />} />
          <Route path="results" element={<Results />} />
          <Route path="reservation" element={<Reservation />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
