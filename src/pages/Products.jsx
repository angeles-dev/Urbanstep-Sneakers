import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import ProductCard from "../components/ProductCard";
import productosLocales from "../data/productos.json";
import { db } from "../firebase";

function Products() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        setCargando(true);
        setError("");

        const productosRef = collection(db, "productos");
        const consulta = await getDocs(productosRef);

        const productosFirebase = consulta.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));

        if (productosFirebase.length > 0) {
          setProductos(productosFirebase);
        } else {
          // Temporalmente usa el JSON si Firestore todavía está vacío.
          setProductos(productosLocales);
        }
      } catch (errorFirebase) {
        console.error("Error al cargar productos:", errorFirebase);

        // Si Firebase falla, la tienda sigue funcionando con el JSON.
        setProductos(productosLocales);
        setError(
          "No se pudo conectar con Firebase. Se muestran los productos locales."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  if (cargando) {
    return (
      <main className="pagina">
        <p className="mensaje-estado">Cargando productos...</p>
      </main>
    );
  }

  return (
    <main className="pagina">
      <div className="titulo-seccion">
        <p>Nuestra colección</p>
        <h1>Productos</h1>
      </div>

      {error && <p className="mensaje-aviso">{error}</p>}

      {productos.length === 0 ? (
        <p className="mensaje-estado">No hay productos disponibles.</p>
      ) : (
        <section className="productos-grid">
          {productos.map((producto) => (
            <ProductCard
              key={producto.id}
              producto={producto}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default Products;