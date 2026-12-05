import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const LOAD_MS = 1000;

// Pantalla de carga breve la primera vez que una sección entra en pantalla: silueta que tapa el
// contenido y una barra segmentada que se completa. El contenido ya está en el DOM (inert mientras
// carga, para no recibir foco). Con prefers-reduced-motion o sin IntersectionObserver no se muestra.
const useSectionLoad = () => {
  const ref = useRef(null);
  const [state, setState] = useState(() =>
    typeof window === 'undefined' ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'done'
      : 'idle',
  );

  useEffect(() => {
    if (state !== 'idle') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('loading');
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [state]);

  useEffect(() => {
    if (state !== 'loading') return undefined;
    const timer = window.setTimeout(() => setState('done'), LOAD_MS + 150);
    return () => window.clearTimeout(timer);
  }, [state]);

  return { ref, state };
};

const SectionLoader = ({ loading }) => (
  <div
    aria-hidden="true"
    style={{ '--load-ms': `${LOAD_MS}ms` }}
    className={`section-loader pointer-events-none absolute -inset-2 z-10 rounded-xl bg-bg ${
      loading ? 'is-running' : ''
    }`}
  >
    <div className="absolute inset-2 rounded-xl border-2 border-dashed border-line bg-surface-2" />
    <div className="sticky top-[42vh] flex justify-center px-4 pt-[14vh]">
      <div className="w-full max-w-xs rounded-md border-2 border-accent-text/60 bg-night px-4 py-3 text-center shadow-[0_0_18px_-4px_rgb(var(--accent)/0.5)]">
        <p className="font-pixel text-sm text-[rgb(232_238_255)]">Cargando...</p>
        <div className="mt-2 h-3 border-2 border-accent bg-night p-px">
          <div className="section-loader-bar h-full bg-accent" />
        </div>
      </div>
    </div>
  </div>
);

// Contenedor común de secciones: ancho, espaciado, separador y encabezado accesible.
const Section = ({ id, eyebrow, title, children }) => {
  const { ref, state } = useSectionLoad();
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-line px-4 py-16 max-sm:pr-14 sm:px-6 md:py-24 lg:px-8"
    >
      <Reveal className="mx-auto max-w-6xl">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
        <div ref={ref} className="relative">
          <div inert={state !== 'done'}>{children}</div>
          {state !== 'done' && <SectionLoader loading={state === 'loading'} />}
        </div>
      </Reveal>
    </section>
  );
};

export default Section;
