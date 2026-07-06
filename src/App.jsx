import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Menu from './pages/Menu';
import SitioFisico from './pages/SitioFisico';

// ScrollToTop helper component to reset scroll on navigation change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-bg-dark text-slate-100 font-sans selection:bg-primary/30">
        {/* Navigation Bar */}
        <Navbar />

        {/* Dynamic Pages Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/sitio-fisico" element={<SitioFisico />} />
          </Routes>
        </main>

        {/* Footer Area */}
        <Footer />
      </div>
    </Router>
  );
}
