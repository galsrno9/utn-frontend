import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <Link to="/" className="logo">
          ChatApp
        </Link>

        <nav aria-label="Navegación principal">
          <Link to="/">Inicio</Link>
          <Link to="/chats">Chats</Link>
          <Link to="/contactos">Contactos</Link>
          <Link to="/agregar">Agregar contacto</Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;