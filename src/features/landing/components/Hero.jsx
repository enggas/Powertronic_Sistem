export const Hero = () => (
  <section id="inicio" className="hero">
    <div className="container hero__inner">
      <div className="hero__text">
        <span className="badge">Venta · Reparación · Componentes</span>
        <h1>
          Todo para tu computadora, <em>en un solo lugar</em>
        </h1>
        <p>
          En Powertronic vendemos equipos y componentes, y reparamos tu
          computadora con técnicos de confianza y seguimiento en cada paso.
        </p>
        <div className="hero__cta">
          <a href="#productos" className="btn btn--primary">Ver productos</a>
          <a href="#contacto" className="btn btn--ghost">Solicitar reparación</a>
        </div>
      </div>

      <div className="hero__card" aria-hidden="true">
        <div className="chip">
          <span>CPU</span>
          <span>RAM</span>
          <span>GPU</span>
          <span>PSU</span>
        </div>
        <div className="hero__glow" />
        <div className="hero__pc">🖥️</div>
      </div>
    </div>
  </section>
)