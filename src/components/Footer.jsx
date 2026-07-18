function Footer() {
  const añoActual = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {añoActual} UrbanStep Sneakers</p>
      <p>Zapatillas urbanas para todos los estilos.</p>
    </footer>
  );
}

export default Footer;