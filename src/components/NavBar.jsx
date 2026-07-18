import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function NavBar() {
  const { cantidadCarrito } = useCart();

  return (
    <header className="header">
      <NavLink to="/" className="logo">
        UrbanStep Sneakers
      </NavLink>

      <nav className="navbar">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "nav-link activo" : "nav-link")}
        >
          Inicio
        </NavLink>

        <NavLink
          to="/productos"
          className={({ isActive }) => (isActive ? "nav-link activo" : "nav-link")}
        >
          Productos
        </NavLink>

        <NavLink
          to="/carrito"
          className={({ isActive }) => (isActive ? "nav-link activo" : "nav-link")}
        >
          Carrito ({cantidadCarrito})
        </NavLink>

        <NavLink
          to="/contacto"
          className={({ isActive }) => (isActive ? "nav-link activo" : "nav-link")}
        >
          Contacto
        </NavLink>
      </nav>
    </header>
  );
}

export default NavBar;