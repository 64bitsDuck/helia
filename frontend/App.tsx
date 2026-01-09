import React from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import AboutPage from "./pages/About";
import { Placeholder } from "./pages/Placeholder";

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/pricing"
              element={<Placeholder title="Nos Offres & Tarifs" />}
            />
            <Route path="/About" element={<AboutPage />} />
            <Route
              path="/contact"
              element={<Placeholder title="Contactez-nous" />}
            />
            <Route
              path="/blog"
              element={<Placeholder title="Le Blog Hélia" />}
            />
            <Route path="/login" element={<Placeholder title="Connexion" />} />
            <Route
              path="/register"
              element={<Placeholder title="Inscription" />}
            />
            <Route
              path="/legal"
              element={<Placeholder title="Mentions Légales" />}
            />
            <Route
              path="/privacy"
              element={<Placeholder title="Politique de Confidentialité" />}
            />
            <Route
              path="/cookies"
              element={<Placeholder title="Gestion des Cookies" />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
