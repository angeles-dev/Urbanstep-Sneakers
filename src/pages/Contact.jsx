import { useState } from "react";

const formularioInicial = {
  nombre: "",
  email: "",
  mensaje: "",
};

function Contact() {
  const [formulario, setFormulario] = useState(formularioInicial);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;

    setFormulario((formularioAnterior) => ({
      ...formularioAnterior,
      [name]: value,
    }));

    setErrores((erroresAnteriores) => ({
      ...erroresAnteriores,
      [name]: "",
    }));

    setEnviado(false);
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!formulario.nombre.trim()) {
      nuevosErrores.nombre = "Ingresá tu nombre.";
    }

    if (!formulario.email.trim()) {
      nuevosErrores.email = "Ingresá tu correo electrónico.";
    } else if (!/\S+@\S+\.\S+/.test(formulario.email)) {
      nuevosErrores.email = "Ingresá un correo válido.";
    }

    if (!formulario.mensaje.trim()) {
      nuevosErrores.mensaje = "Escribí tu consulta.";
    } else if (formulario.mensaje.trim().length < 10) {
      nuevosErrores.mensaje =
        "El mensaje debe tener al menos 10 caracteres.";
    }

    return nuevosErrores;
  };

  const manejarEnvio = (evento) => {
    evento.preventDefault();

    const nuevosErrores = validarFormulario();

    if (Object.keys(nuevosErrores).length > 0) {
      setErrores(nuevosErrores);
      return;
    }

    setEnviado(true);
    setFormulario(formularioInicial);
    setErrores({});
  };

  return (
    <main className="pagina">
      <div className="titulo-seccion">
        <p>Estamos para ayudarte</p>
        <h1>Contacto</h1>
      </div>

      <section className="contacto-contenedor">
        <div className="contacto-informacion">
          <h2>UrbanStep Sneakers</h2>

          <p>
            Completá el formulario para consultarnos sobre productos, talles,
            envíos o medios de pago.
          </p>

          <p>
            <strong>Horario:</strong> lunes a sábado, de 9:00 a 20:00.
          </p>
        </div>

        <form className="contacto-formulario" onSubmit={manejarEnvio} noValidate>
          <div className="campo-formulario">
            <label htmlFor="nombre">Nombre</label>

            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formulario.nombre}
              onChange={manejarCambio}
              placeholder="Ingresá tu nombre"
            />

            {errores.nombre && (
              <p className="mensaje-error">{errores.nombre}</p>
            )}
          </div>

          <div className="campo-formulario">
            <label htmlFor="email">Correo electrónico</label>

            <input
              type="email"
              id="email"
              name="email"
              value={formulario.email}
              onChange={manejarCambio}
              placeholder="nombre@correo.com"
            />

            {errores.email && (
              <p className="mensaje-error">{errores.email}</p>
            )}
          </div>

          <div className="campo-formulario">
            <label htmlFor="mensaje">Mensaje</label>

            <textarea
              id="mensaje"
              name="mensaje"
              value={formulario.mensaje}
              onChange={manejarCambio}
              placeholder="Escribí tu consulta"
              rows="6"
            />

            {errores.mensaje && (
              <p className="mensaje-error">{errores.mensaje}</p>
            )}
          </div>

          <button type="submit" className="boton">
            Enviar consulta
          </button>

          {enviado && (
            <p className="mensaje-exito">
              ¡Gracias por escribirnos! Recibimos tu consulta.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default Contact;