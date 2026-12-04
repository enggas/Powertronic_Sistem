import { categorias } from '../data/landingData'

export const Categories = () => (
  <section id="productos" className="section section--alt">
    <div className="container">
      <h2 className="section__title">Explora por categoría</h2>
      <p className="section__sub">Las mejores marcas en componentes y equipos.</p>

      <div className="grid grid--6">
        {categorias.map((categoria) => (
          <a key={categoria.nombre} href="#contacto" className="cat">
            <span className="cat__icon">{categoria.icono}</span>
            <span>{categoria.nombre}</span>
          </a>
        ))}
      </div>
    </div>
  </section>
)