import { Link } from "react-router-dom";

import "../styles/Header.css";

function Header({ search, setSearch }) {
  return (
    <header className="header">
      <Link to="/" className="logo">
        🎬 Catálogo de Filmes
      </Link>

      <input
        type="text"
        placeholder="Pesquisar filmes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Link to="/favorites" className="favorites-btn">
        ❤️ Meus Favoritos
      </Link>
    </header>
  );
}

export default Header;