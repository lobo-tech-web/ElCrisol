import { Link } from 'react-router-dom';
import { bakery } from '../data/bakery';

export default function Footer() {
  return <footer className="footer"><div className="wrap footer-top"><Link to="/" className="brand">El Crisol<span>PANADERÍA Y CONFITERÍA</span></Link><p>El sabor de encontrarnos.<br />Desde 1958.</p><div><a href={bakery.phoneHref}>{bakery.phone}</a><a href={bakery.mapsHref} target="_blank" rel="noreferrer">{bakery.address}</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} El Crisol</span><span>Tradición que se comparte.</span></div></footer>;
}
