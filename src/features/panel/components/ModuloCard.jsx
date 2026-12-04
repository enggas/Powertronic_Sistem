export const ModuloCard = ({ modulo }) => (
  <article className="modulo-card">
    <span className="modulo-card__icono" aria-hidden="true">
      {modulo.icono}
    </span>
    <h3 className="modulo-card__titulo">{modulo.titulo}</h3>
    <p className="modulo-card__texto">{modulo.descripcion}</p>
    <span className="modulo-card__estado">Próximamente</span>
  </article>
)