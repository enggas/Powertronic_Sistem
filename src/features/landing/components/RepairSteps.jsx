import { pasos } from '../data/landingData'

export const RepairSteps = () => (
  <section id="reparacion" className="section">
    <div className="container">
      <h2 className="section__title">¿Cómo funciona la reparación?</h2>
      <p className="section__sub">Un proceso claro y transparente.</p>

      <div className="grid grid--4">
        {pasos.map((paso) => (
          <article key={paso.n} className="step">
            <span className="step__n">{paso.n}</span>
            <h3>{paso.titulo}</h3>
            <p>{paso.texto}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
)