const ANIO = new Date().getFullYear()

export const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <span className="logo">
        Power<span>tronic</span>
      </span>
      <small>© {ANIO} Powertronic. Todos los derechos reservados.</small>
    </div>
  </footer>
)