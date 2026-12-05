import ProductGallery from "../components/ProductGallery";
import { bakery } from "../data/bakery";

export default function Products() {
  return (
    <section className="section wrap catalog">
      <span className="eyebrow">PANADERÍA Y CONFITERÍA EL CRISOL</span>
      <h1>
        Elegí tu próximo <em>favorito.</em>
      </h1>

      <p className="catalog-intro">
        Dulce o salado, para vos o para compartir. Conocé nuestros productos y
        consultanos por tu elección.
      </p>

      <ProductGallery />
      <div className="catalog-note">
        ¿Estás organizando un encuentro?{" "}
        <a
          className="text-link"
          href={bakery.whatsappHref}
          target="_blank"
          rel="noreferrer"
        >
          Consultanos por WhatsApp
        </a>
      </div>
    </section>
  );
}
