import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import WhatsApp from "@mui/icons-material/WhatsApp";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import { bakery } from "./data/bakery";

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title =
      pathname === "/productos"
        ? "Nuestros productos · El Crisol"
        : "El Crisol · Panadería y confitería desde 1958";
    if (hash)
      requestAnimationFrame(() =>
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth" }),
      );
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos" element={<Products />} />
          <Route
            path="*"
            element={
              <section className="section wrap not-found">
                <span className="eyebrow">EL CRISOL</span>
                <h1>Esta página no está en el menú.</h1>
                <Link to="/" className="button">
                  Volver al inicio
                </Link>
              </section>
            }
          />
        </Routes>
      </main>

      <Footer />

      <a
        className="whatsapp-float"
        href={bakery.whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Contactar a El Crisol por WhatsApp"
      >
        <WhatsApp />
      </a>
    </>
  );
}
