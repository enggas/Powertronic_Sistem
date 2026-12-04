import { ventajas } from '../data/landingData'

export const Perks = () => (
  <section className="section section--alt">
    <div className="container perks">
      <div>
        <h2 className="section__title" style={{ textAlign: 'left' }}>
          ¿Por qué elegir Powertronic?
        </h2>
        <p className="section__sub" style={{ textAlign: 'left', margin: 0 }}>
          Combinamos venta y servicio técnico para que no tengas que ir a
          ningún otro lado.
        </p>
      </div>

      <ul className="perks__list">
        {ventajas.map((ventaja) => (
          <li key={ventaja}>
            <span>✔</span> {ventaja}
          </li>
        ))}
      </ul>
    </div>
  </section>
)