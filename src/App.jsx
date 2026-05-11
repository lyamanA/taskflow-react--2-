import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Nav      from './components/Nav.jsx';
import Home     from './pages/Home.jsx';
import Edit     from './pages/Edit.jsx';
import Details  from './pages/Details.jsx';
import NotFound from './pages/NotFound.jsx';
import './styles/main.css';

export default function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/"        element={<Home />}     />
        <Route path="/edit"    element={<Edit />}     />
        <Route path="/details" element={<Details />}  />
        <Route path="*"        element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
