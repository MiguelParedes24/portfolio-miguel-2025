import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { useCascade } from '../../hooks/useCascade';

// Contenedor común de secciones: ancho, espaciado, separador y encabezado accesible.
// Los elementos marcados con data-reveal dentro de la sección aparecen en cascada.
const Section = ({ id, eyebrow, title, children }) => {
  const ref = useCascade();
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-line px-4 py-16 max-sm:pr-14 sm:px-6 md:py-24 lg:px-8"
    >
      <div ref={ref} className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
        </Reveal>
        {children}
      </div>
    </section>
  );
};

export default Section;
