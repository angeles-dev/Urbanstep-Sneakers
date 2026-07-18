import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ producto }) {
  const { agregarAlCarrito } = useCart();

  const precioFormateado = producto.precio.toLocaleString("es-AR");

  return (
    <article className="card">
      <Link to={`/productos/${producto.id}`}>
        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="card-imagen"
        />
      </Link>

      <div className="card-contenido">
        <h3>{producto.nombre}</h3>

        <p className="card-precio">${precioFormateado}</p>

        <div className="card-botones">
          <Link
            to={`/productos/${producto.id}`}
            className="boton boton-secundario"
          >
            Ver detalle
          </Link>

          <button
            type="button"
            className="boton"
            onClick={() => agregarAlCarrito(producto)}
          >
            Agregar al carrito
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;