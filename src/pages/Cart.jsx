import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    carrito,
    aumentarCantidad,
    disminuirCantidad,
    eliminarDelCarrito,
    vaciarCarrito,
    totalCarrito,
  } = useCart();

  if (carrito.length === 0) {
    return (
      <main className="pagina carrito-vacio">
        <h1>Tu carrito está vacío</h1>
        <p>Todavía no agregaste ningún producto.</p>

        <Link to="/productos" className="boton">
          Ver productos
        </Link>
      </main>
    );
  }

  return (
    <main className="pagina">
      <div className="titulo-seccion">
        <p>Tu compra</p>
        <h1>Carrito</h1>
      </div>

      <section className="carrito-contenedor">
        <div className="carrito-lista">
          {carrito.map((producto) => (
            <article className="carrito-item" key={producto.id}>
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="carrito-imagen"
              />

              <div className="carrito-info">
                <h2>{producto.nombre}</h2>

                <p>
                  Precio unitario: $
                  {Number(producto.precio).toLocaleString("es-AR")}
                </p>

                <div className="cantidad-controles">
                  <button
                    type="button"
                    onClick={() => disminuirCantidad(producto.id)}
                    aria-label={`Disminuir cantidad de ${producto.nombre}`}
                  >
                    −
                  </button>

                  <span>{producto.cantidad}</span>

                  <button
                    type="button"
                    onClick={() => aumentarCantidad(producto.id)}
                    aria-label={`Aumentar cantidad de ${producto.nombre}`}
                  >
                    +
                  </button>
                </div>

                <p className="carrito-subtotal">
                  Subtotal: $
                  {(producto.precio * producto.cantidad).toLocaleString("es-AR")}
                </p>

                <button
                  type="button"
                  className="boton-eliminar"
                  onClick={() => eliminarDelCarrito(producto.id)}
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="carrito-resumen">
          <h2>Resumen de compra</h2>

          <p>
            Productos:{" "}
            {carrito.reduce(
              (cantidad, producto) => cantidad + producto.cantidad,
              0
            )}
          </p>

          <p className="carrito-total">
            Total: ${totalCarrito.toLocaleString("es-AR")}
          </p>

          <button type="button" className="boton">
            Finalizar compra
          </button>

          <button
            type="button"
            className="boton boton-secundario"
            onClick={vaciarCarrito}
          >
            Vaciar carrito
          </button>
        </aside>
      </section>
    </main>
  );
}

export default Cart;