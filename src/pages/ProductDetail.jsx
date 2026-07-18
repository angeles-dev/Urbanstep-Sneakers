import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import productos from "../data/productos.json";

function ProductDetail() {
  const { id } = useParams();
  const { agregarAlCarrito } = useCart();

  const producto = productos.find(
    (item) => String(item.id) === String(id)
  );

  if (!producto) {
    return (
      <main className="pagina detalle-no-encontrado">
        <h1>Producto no encontrado</h1>
        <p>El producto que buscás no está disponible.</p>

        <Link to="/productos" className="boton">
          Volver a productos
        </Link>
      </main>
    );
  }

  const precioFormateado = Number(producto.precio).toLocaleString("es-AR");

  return (
    <main className="pagina">
      <section className="producto-detalle">
        <div className="detalle-imagen-contenedor">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="detalle-imagen"
          />
        </div>

        <div className="detalle-informacion">
          <Link to="/productos" className="volver-link">
            ← Volver a productos
          </Link>

          <h1>{producto.nombre}</h1>

          <p className="detalle-precio">${precioFormateado}</p>

          <p className="detalle-descripcion">
            {producto.descripcion ||
              "Zapatillas urbanas cómodas y versátiles para usar todos los días."}
          </p>

          {producto.categoria && (
            <p>
              <strong>Categoría:</strong> {producto.categoria}
            </p>
          )}

          <button
            type="button"
            className="boton"
            onClick={() => agregarAlCarrito(producto)}
          >
            Agregar al carrito
          </button>
        </div>
      </section>
    </main>
  );
}

export default ProductDetail;