import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './hooks/CartProvider';
import Navbar from './components/Navbar';
import Preloader from './components/Preloader';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Inicio from './pages/Inicio';
import Menu from './pages/Menu';
import SitioFisico from './pages/SitioFisico';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <CartProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <Preloader />
        <div className="flex flex-col min-h-screen bg-bg-dark text-slate-100 font-sans selection:bg-primary/30">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/sitio-fisico" element={<SitioFisico />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </Router>
    </CartProvider>
  );
}
