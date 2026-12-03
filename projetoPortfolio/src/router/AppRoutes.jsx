import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Home from "@/pages/Home";
import Projetos from "@/pages/Projetos";
import Sobre from "@/pages/Sobre";
import Roadmap from "@/pages/Roadmap";

// Mantém a navegação por âncoras da Home e inicia as novas páginas no topo.
function ScrollToPage() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key]);

  return null;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <ScrollToPage />

      <header className="relative z-20">
        <Navbar />
      </header>

      <main className="relative z-10 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="*" element={<Link to="/" className="mx-5 my-16 inline-block text-accent">Página não encontrada. Voltar ao início</Link>} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default AppRoutes;
