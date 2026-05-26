import "../styles/Header.css";

function Header({ search, setSearch }) {
  return (
    <header className="header">
      <h1>Catálogo de Filmes</h1>

      <input
        type="text"
        placeholder="Pesquisar filmes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </header>
  );
}

export default Header;