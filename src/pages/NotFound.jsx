import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="pagina pagina-no-encontrada">
      <p className="error-numero">404</p>

      <h1>Página no encontrada</h1>

      <p>La dirección que ingresaste no existe o fue modificada.</p>

      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </main>
  );
}

export default NotFound;