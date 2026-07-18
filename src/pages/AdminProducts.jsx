import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

const estadoInicial = {
  nombre: "",
  precio: "",
  imagen: "",
  descripcion: "",
  categoria: "",
  stock: "",
};

function AdminProducts() {
  const [formulario, setFormulario] = useState(estadoInicial);
  const [productos, setProductos] = useState([]);
  const [productoEditandoId, setProductoEditandoId] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [cargandoProductos, setCargandoProductos] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const productosRef = collection(db, "productos");

    const cancelarSuscripcion = onSnapshot(
      productosRef,
      (consulta) => {
        const productosFirebase = consulta.docs.map((documento) => ({
          id: documento.id,
          ...documento.data(),
        }));

        setProductos(productosFirebase);
        setCargandoProductos(false);
      },
      (errorFirebase) => {
        console.error("Error al cargar productos:", errorFirebase);
        setError("No se pudieron cargar los productos.");
        setCargandoProductos(false);
      }
    );

    return () => cancelarSuscripcion();
  }, []);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));

    setError("");
    setMensaje("");
  };

  const validarFormulario = () => {
    const precio = Number(formulario.precio);
    const stock = Number(formulario.stock);

    if (!formulario.nombre.trim()) {
      return "El nombre es obligatorio.";
    }

    if (!Number.isFinite(precio) || precio <= 0) {
      return "El precio debe ser mayor que cero.";
    }

    if (!formulario.imagen.trim()) {
      return "La URL de la imagen es obligatoria.";
    }

    if (!Number.isInteger(stock) || stock < 0) {
      return "El stock debe ser un número entero igual o mayor que cero.";
    }

    return "";
  };

  const limpiarFormulario = () => {
    setFormulario(estadoInicial);
    setProductoEditandoId(null);
  };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    setMensaje("");
    setError("");

    const errorValidacion = validarFormulario();

    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    const datosProducto = {
      nombre: formulario.nombre.trim(),
      precio: Number(formulario.precio),
      imagen: formulario.imagen.trim(),
      descripcion: formulario.descripcion.trim(),
      categoria: formulario.categoria.trim(),
      stock: Number(formulario.stock),
      actualizadoEn: serverTimestamp(),
    };

    try {
      setGuardando(true);

      if (productoEditandoId) {
        const productoRef = doc(db, "productos", productoEditandoId);

        await updateDoc(productoRef, datosProducto);

        setMensaje("Producto actualizado correctamente.");
      } else {
        await addDoc(collection(db, "productos"), {
          ...datosProducto,
          creadoEn: serverTimestamp(),
        });

        setMensaje("Producto agregado correctamente.");
      }

      limpiarFormulario();
    } catch (errorFirebase) {
      console.error("Error al guardar el producto:", errorFirebase);
      setError("No se pudo guardar el producto en Firebase.");
    } finally {
      setGuardando(false);
    }
  };

  const comenzarEdicion = (producto) => {
    setProductoEditandoId(producto.id);

    setFormulario({
      nombre: producto.nombre ?? "",
      precio: producto.precio ?? "",
      imagen: producto.imagen ?? "",
      descripcion: producto.descripcion ?? "",
      categoria: producto.categoria ?? "",
      stock: producto.stock ?? "",
    });

    setMensaje("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const cancelarEdicion = () => {
    limpiarFormulario();
    setMensaje("Edición cancelada.");
    setError("");
  };

  const eliminarProducto = async (producto) => {
    const confirmado = window.confirm(
      `¿Querés eliminar el producto "${producto.nombre}"?`
    );

    if (!confirmado) {
      return;
    }

    try {
      setError("");
      setMensaje("");

      await deleteDoc(doc(db, "productos", producto.id));

      if (productoEditandoId === producto.id) {
        limpiarFormulario();
      }

      setMensaje("Producto eliminado correctamente.");
    } catch (errorFirebase) {
      console.error("Error al eliminar el producto:", errorFirebase);
      setError("No se pudo eliminar el producto.");
    }
  };

  return (
    <main className="pagina">
      <div className="titulo-seccion">
        <p>Administración</p>
        <h1>
          {productoEditandoId ? "Editar producto" : "Agregar producto"}
        </h1>
      </div>

      <form className="admin-formulario" onSubmit={manejarEnvio}>
        <div className="campo-formulario">
          <label htmlFor="nombre">Nombre</label>

          <input
            id="nombre"
            name="nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            placeholder="Ejemplo: Zapatilla Urban Run"
            required
          />
        </div>

        <div className="campo-formulario">
          <label htmlFor="precio">Precio</label>

          <input
            id="precio"
            name="precio"
            type="number"
            min="1"
            value={formulario.precio}
            onChange={manejarCambio}
            placeholder="120000"
            required
          />
        </div>

        <div className="campo-formulario">
          <label htmlFor="imagen">URL de la imagen</label>

          <input
            id="imagen"
            name="imagen"
            type="url"
            value={formulario.imagen}
            onChange={manejarCambio}
            placeholder="https://..."
            required
          />
        </div>

        <div className="campo-formulario">
          <label htmlFor="categoria">Categoría</label>

          <input
            id="categoria"
            name="categoria"
            value={formulario.categoria}
            onChange={manejarCambio}
            placeholder="Running, Lifestyle..."
          />
        </div>

        <div className="campo-formulario">
          <label htmlFor="stock">Stock</label>

          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={formulario.stock}
            onChange={manejarCambio}
            placeholder="10"
            required
          />
        </div>

        <div className="campo-formulario campo-completo">
          <label htmlFor="descripcion">Descripción</label>

          <textarea
            id="descripcion"
            name="descripcion"
            rows="5"
            value={formulario.descripcion}
            onChange={manejarCambio}
            placeholder="Descripción del producto"
          />
        </div>

        {formulario.imagen && (
          <div className="admin-vista-previa campo-completo">
            <p>Vista previa</p>

            <img
              src={formulario.imagen}
              alt="Vista previa del producto"
              onError={(evento) => {
                evento.currentTarget.style.display = "none";
              }}
            />
          </div>
        )}

        {error && <p className="mensaje-error campo-completo">{error}</p>}

        {mensaje && (
          <p className="mensaje-exito campo-completo">{mensaje}</p>
        )}

        <div className="admin-acciones-formulario campo-completo">
          <button className="boton" type="submit" disabled={guardando}>
            {guardando
              ? "Guardando..."
              : productoEditandoId
                ? "Guardar cambios"
                : "Agregar producto"}
          </button>

          {productoEditandoId && (
            <button
              className="boton boton-secundario"
              type="button"
              onClick={cancelarEdicion}
              disabled={guardando}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>

      <section className="admin-listado">
        <div className="titulo-seccion">
          <p>Catálogo</p>
          <h2>Productos cargados</h2>
        </div>

        {cargandoProductos ? (
          <p className="mensaje-estado">Cargando productos...</p>
        ) : productos.length === 0 ? (
          <p className="mensaje-estado">
            Todavía no hay productos en Firebase.
          </p>
        ) : (
          <div className="admin-productos-grid">
            {productos.map((producto) => (
              <article className="admin-producto-card" key={producto.id}>
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  onError={(evento) => {
                    evento.currentTarget.style.display = "none";
                  }}
                />

                <div className="admin-producto-info">
                  <h3>{producto.nombre}</h3>

                  <p className="admin-producto-precio">
                    ${Number(producto.precio).toLocaleString("es-AR")}
                  </p>

                  <p>
                    <strong>Categoría:</strong>{" "}
                    {producto.categoria || "Sin categoría"}
                  </p>

                  <p>
                    <strong>Stock:</strong> {producto.stock ?? 0}
                  </p>

                  <div className="admin-producto-acciones">
                    <button
                      type="button"
                      className="boton boton-editar"
                      onClick={() => comenzarEdicion(producto)}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      className="boton boton-eliminar-admin"
                      onClick={() => eliminarProducto(producto)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default AdminProducts;