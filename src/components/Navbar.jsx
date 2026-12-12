import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ favoritesCount }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Vitrina, inicio">
          <span className="brand-mark" aria-hidden="true">V</span>
          Vitrina<span className="brand-dot">.</span>
        </Link>
        <nav aria-label="Navegación principal">
          <NavLink to="/" end>Catálogo</NavLink>
          <NavLink to="/favoritos">Favoritos <span className="count">{favoritesCount}</span></NavLink>
        </nav>
      </div>
    </header>
  );
}
