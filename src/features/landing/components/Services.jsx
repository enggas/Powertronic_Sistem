import { servicios } from '../data/landingData'

export const Services = () => (
  <section id="servicios" className="section">
    <div className="container">
      <h2 className="section__title">Nuestros servicios</h2>
      <p className="section__sub">Soluciones completas para particulares y empresas.</p>

      <div className="grid grid--4">
        {servicios.map((servicio) => (
          <article key={servicio.titulo} className="card">
            <div className="card__icon">{servicio.icon}</div>
            <h3>{servicio.titulo}</h3>
            <p>{servicio.texto}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)