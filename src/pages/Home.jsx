import { Link } from "react-router-dom";
import productos from "../data/productos.json";
import heroImg from "../assets/hero.png";

const categorias = [
  {
    titulo: "Running",
    descripcion: "Rendimiento y comodidad para superar tus límites.",
    imagen: heroImg,
  },
  {
    titulo: "Lifestyle",
    descripcion: "Diseño icónico para acompañarte todos los días.",
    imagen: heroImg,
  },
  {
    titulo: "Streetwear",
    descripcion: "Estilo urbano que marca tu propio camino.",
    imagen: heroImg,
  },
];

function Home() {
  const productosDestacados = productos.slice(0, 6);

  return (
    <main className="home">
      <section
        className="hero"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(0, 0, 0, 0.98) 0%,
              rgba(0, 0, 0, 0.76) 42%,
              rgba(0, 0, 0, 0.12) 100%
            ),
            url(${heroImg})
          `,
        }}
      >
        <div className="hero-contenido">
          <p className="hero-etiqueta">Nueva colección 2026</p>

          <h1>
            UrbanStep
            <span>Sneakers</span>
          </h1>

          <p className="hero-descripcion">
            Encontrá las mejores zapatillas urbanas para todos los estilos.
          </p>

          <Link to="/productos" className="boton hero-boton">
            Comprar ahora
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="categorias-home">
        {categorias.map((categoria) => (
          <article className="categoria-card" key={categoria.titulo}>
            <img
              src={categoria.imagen}
              alt={`Zapatillas de estilo ${categoria.titulo}`}
            />

            <div className="categoria-overlay">
              <h2>{categoria.titulo}</h2>
              <p>{categoria.descripcion}</p>

              <Link to="/productos" className="categoria-boton">
                Ver colección
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="destacados-home">
        <div className="encabezado-destacados">
          <div>
            <p className="seccion-etiqueta">Destacados</p>
            <h2>Productos destacados</h2>
          </div>

          <Link to="/productos" className="ver-todos">
            Ver todos →
          </Link>
        </div>

        {productosDestacados.length > 0 ? (
          <div className="destacados-grid">
            {productosDestacados.map((producto) => (
              <article className="destacado-card" key={producto.id}>
                <Link to={`/productos/${producto.id}`}>
                  <img
                    src={producto.imagen}
                    alt={producto.nombre}
                    onError={(evento) => {
                      evento.currentTarget.src = heroImg;
                    }}
                  />
                </Link>

                <div className="destacado-info">
                  <div>
                    <h3>{producto.nombre}</h3>
                    <p>
                      ${Number(producto.precio).toLocaleString("es-AR")}
                    </p>
                  </div>

                  <Link
                    to={`/productos/${producto.id}`}
                    className="destacado-boton"
                    aria-label={`Ver ${producto.nombre}`}
                  >
                    →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mensaje-estado">
            No hay productos destacados disponibles.
          </p>
        )}
      </section>

      <section className="marcas-home" aria-label="Marcas disponibles">
        <p>Nike</p>
        <p>Adidas</p>
        <p>Puma</p>
        <p>New Balance</p>
        <p>Vans</p>
        <p>Converse</p>
      </section>

      <section className="newsletter-home">
        <div>
          <p className="seccion-etiqueta">UrbanStep Club</p>
          <h2>Recibí novedades y ofertas</h2>
          <p>
            Suscribite para conocer nuevos lanzamientos, promociones y
            colecciones.
          </p>
        </div>

        <form
          className="newsletter-formulario"
          onSubmit={(evento) => evento.preventDefault()}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Correo electrónico
          </label>

          <input
            id="newsletter-email"
            type="email"
            placeholder="Tu correo electrónico"
            required
          />

          <button type="submit">Suscribirme</button>
        </form>
      </section>
    </main>
  );
}

export default Home;