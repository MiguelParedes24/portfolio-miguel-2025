import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// Contenedor común de secciones: ancho, espaciado, separador y encabezado accesible.
const Section = ({ id, eyebrow, title, children }) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="border-t border-line px-4 py-16 max-sm:pr-14 sm:px-6 md:py-24 lg:px-8"
  >
    <Reveal className="mx-auto max-w-6xl">
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
      {children}
    </Reveal>
  </section>
);

export default Section;
