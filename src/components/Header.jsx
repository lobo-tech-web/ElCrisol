import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import MenuRounded from "@mui/icons-material/MenuRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import WhatsApp from "@mui/icons-material/WhatsApp";
import { bakery } from "../data/bakery";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = () => setOpen(false);
  return (
    <>
      <div className="announcement">
        PANADERÍA Y CONFITERÍA
        <span>·</span>
        COMPARTIENDO SABORES DESDE 1958
      </div>

      <header className="header wrap">
        <Link
          className="brand"
          to="/"
          onClick={close}
          aria-label="El Crisol, inicio"
        >
          El Crisol
          <span>PANADERÍA Y CONFITERÍA</span>
        </Link>

        <button
          className="menu-toggle"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseRounded /> : <MenuRounded />}
        </button>

        <nav
          id="navigation"
          className={open ? "navigation is-open" : "navigation"}
          aria-label="Navegación principal"
        >
          <NavLink to="/" end onClick={close}>
            Inicio
          </NavLink>

          <NavLink to="/productos" onClick={close}>
            Nuestros productos
          </NavLink>

          <Link
            to="/#nosotros"
            onClick={() => {
              close();
              if (location.pathname === "/")
                document
                  .getElementById("nosotros")
                  ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Nuestra esencia
          </Link>

          <Link
            to="/#contacto"
            onClick={() => {
              close();
              if (location.pathname === "/")
                document
                  .getElementById("contacto")
                  ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Encontranos
          </Link>
        </nav>

        <a
          className="button small header-contact"
          href={bakery.whatsappHref}
          target="_blank"
          rel="noreferrer"
        >
          <WhatsApp fontSize="small" /> Hablemos
        </a>
      </header>
    </>
  );
}
