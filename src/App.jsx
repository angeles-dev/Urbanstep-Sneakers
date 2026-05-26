import "./App.css";
import productos from "./data/productos.json";

import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import { CartProvider, useCart } from "./context/CartContext";

function NavBar() {
  const { cantidadCarrito } = useCart();

  return (
    <header>
      <h1>UrbanStep Sneakers 👟</h1>

      <nav>
        <Link to="/">Inicio</Link> |{" "}
        <Link to="/productos">Productos</Link> |{" "}
        <Link to="/carrito">Carrito ({cantidadCarrito})</Link> |{" "}
        <Link to="/contacto">Contacto</Link>
      </nav>
    </header>
  );
}

function Inicio() {
  return (
    <section>
      <h2>Bienvenida a UrbanStep Sneakers</h2>
      <p>Las mejores zapatillas urbanas para tu estilo.</p>
    </section>
  );
}

function Productos() {
  const { agregarAlCarrito } = useCart();

  return (
    <section className="productos">
      <h2>Productos</h2>

      <div className="productos-grid">
        {productos.map((producto) => (
          <div className="card" key={producto.id}>
            <img src={producto.imagen} alt={producto.nombre} width="250" />

            <h3>{producto.nombre}</h3>

            <p>${producto.precio}</p>

            <button onClick={() => agregarAlCarrito(producto)}>
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function Carrito() {
  const { carrito, vaciarCarrito, total } = useCart();

  return (
    <section>
      <h2>Carrito 🛒</h2>

      {carrito.length === 0 ? (
        <p>No hay productos agregados.</p>
      ) : (
        <>
          {carrito.map((producto, index) => (
            <div className="card" key={index}>
              <h3>{producto.nombre}</h3>
              <p>${producto.precio}</p>
            </div>
          ))}

          <h3>Total: ${total}</h3>

          <button onClick={vaciarCarrito}>Vaciar carrito</button>
        </>
      )}
    </section>
  );
}

function Contacto() {
  return (
    <section>
      <h2>Contacto</h2>
      <p>Email: urbanstep@gmail.com</p>
    </section>
  );
}

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <NavBar />

        <main>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;