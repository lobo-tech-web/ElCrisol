import { Link } from "react-router-dom";
import WhatsApp from "@mui/icons-material/WhatsApp";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import BakeryDiningOutlined from "@mui/icons-material/BakeryDiningOutlined";
import LocalCafeOutlined from "@mui/icons-material/LocalCafeOutlined";
import FavoriteBorderRounded from "@mui/icons-material/FavoriteBorderRounded";
import ProductGallery from "../components/ProductGallery";
import { bakery } from "../data/bakery";

export default function Home() {
  return (
    <>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="line" /> EL CRISOL · DESDE 1958
          </span>

          <h1 id="hero-title">
            El sabor de
            <br />
            sentirse <em>en casa.</em>
          </h1>

          <p>Hay aromas que nos reúnen.</p>

          <p>
            Pan, facturas y algo rico para compartir, encontrá tu próximo
            favorito en <strong>El Crisol</strong>.
          </p>

          <div className="hero-buttons">
            <Link className="button" to="/productos">
              Descubrí nuestros productos
            </Link>
            <a className="text-link" href="#contacto">
              Vení a conocernos
            </a>
          </div>

          <div className="hero-note">
            <BakeryDiningOutlined />
            <span>
              Panadería y confitería
              <br />
              <strong>De nuestra casa a tu mesa.</strong>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image">
            <img
              src="/images/pan-dulce.jpg"
              alt="Pan dulce de El Crisol"
              fetchPriority="high"
              width="960"
              height="1280"
            />
          </div>

          <div className="heritage-stamp">
            <span>CALIDAD Y TRADICIÓN</span>

            <BakeryDiningOutlined />

            <strong>Desde 1958</strong>
          </div>

          <div className="image-caption">
            <span>Un clásico de las fiestas</span>
            <strong>Siempre hay lugar para un pan dulce.</strong>
          </div>
        </div>
      </section>

      <div className="ribbon" aria-label="Nuestras especialidades">
        <span>Panadería</span>
        <span className="ribbon-flower">✳</span>
        <span>Confitería</span>
        <span className="ribbon-flower">✳</span>
        <span>Dulces momentos</span>
        <span className="ribbon-flower">✳</span>
        <span>Desde 1958</span>
      </div>

      <section className="section wrap" id="productos">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HECHOS PARA DISFRUTAR</span>
            <h2>
              Pequeños gustos.
              <br />
              <em>Grandes momentos.</em>
            </h2>
          </div>

          <div className="heading-aside">
            <p>
              Para el desayuno, para el mate,
              <br />
              para compartir. ¿Con cuál te tentás?
            </p>
            <Link className="text-link" to="/productos">
              Ver todos los productos
            </Link>
          </div>
        </div>
        <ProductGallery featured />
      </section>

      <section className="story" id="nosotros">
        <div className="wrap story-layout">
          <div className="story-visual">
            <img
              src="/images/marca.jpg"
              alt="Identidad de El Crisol, desde 1958, con ilustraciones de panes y utensilios de panadería"
              loading="lazy"
              width="600"
              height="600"
            />
          </div>

          <div className="story-copy">
            <span className="eyebrow">NUESTRA ESENCIA</span>
            <h2>
              Una tradición.
              <br />
              <em>Mil formas de compartirla.</em>
            </h2>
            <p>
              Desde 1958, El Crisol es un nombre ligado a la panadería y la
              confitería. Hoy, una nueva generación sigue dando vida a esa
              identidad.
            </p>
            <p>
              El pan que acompaña la mesa, las facturas de la merienda y los
              sabores de una celebración. Nos gusta ser parte de esos momentos.
            </p>
            <div className="story-values">
              <span>
                <LocalCafeOutlined /> Lo cotidiano
              </span>
              <span>
                <FavoriteBorderRounded /> Lo compartido
              </span>
              <span>
                <BakeryDiningOutlined /> Lo nuestro
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="gather-section wrap">
        <div>
          <span className="eyebrow">SI HAY ENCUENTRO, HAY ALGO RICO</span>
          <h2>
            Vos poné la ocasión.
            <br />
            <em>Nosotros, el sabor.</em>
          </h2>
          <p>
            Sándwiches de miga, especialidades saladas y dulces para acompañar
            tus encuentros. Escribinos y consultá las opciones disponibles.
          </p>
          <a
            className="button"
            href={bakery.whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsApp fontSize="small" /> Hacé tu consulta
          </a>
        </div>

        <img
          src="/images/sandwiches.jpg"
          alt="Surtido de sándwiches de miga de El Crisol"
          loading="lazy"
          width="1280"
          height="1006"
        />
      </section>

      <section id="contacto" className="contact">
        <div className="wrap contact-layout">
          <div>
            <span className="eyebrow">TE ESPERAMOS</span>
            <h2>
              Nos vemos
              <br />
              <em>en El Crisol.</em>
            </h2>
            <p>
              Pasá por algo rico o comunicate con nosotros.
              <br />
              Siempre hay un buen motivo para encontrarnos.
            </p>
          </div>

          <div className="contact-details">
            <a href={bakery.mapsHref} target="_blank" rel="noreferrer">
              <PlaceOutlined />
              <span>
                <small>ENCONTRANOS EN</small>
                <strong>{bakery.address}</strong>
                <span className="contact-link">Ver cómo llegar</span>
              </span>
            </a>

            <a href={bakery.phoneHref}>
              <PhoneOutlined />
              <span>
                <small>LLAMANOS</small>
                <strong>{bakery.phone}</strong>
              </span>
            </a>

            <a href={bakery.whatsappHref} target="_blank" rel="noreferrer">
              <WhatsApp />
              <span>
                <small>ESCRIBINOS POR WHATSAPP</small>
                <strong>{bakery.whatsapp}</strong>
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
