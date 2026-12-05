import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import QuestCard from './QuestCard';

// Carrusel de misiones con scroll-snap nativo: el swipe en el celular y la rueda funcionan
// sin JS. Los botones, los chips y las flechas del teclado mueven el scroll; el índice
// actual se deduce de la posición del scroll.
const iconButton =
  'inline-flex h-10 w-10 items-center justify-center rounded-md border border-accent-text/60 text-accent-text transition-colors duration-200 hover:bg-accent/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent';

const ProjectsCarousel = ({ projects }) => {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((next) => {
    const track = trackRef.current;
    const slide = track?.children[next];
    if (!slide) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: slide.offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    let raf = 0;
    const update = () => {
      raf = 0;
      const slides = [...track.children];
      let closest = 0;
      slides.forEach((slide, i) => {
        if (Math.abs(slide.offsetLeft - track.scrollLeft) < Math.abs(slides[closest].offsetLeft - track.scrollLeft)) {
          closest = i;
        }
      });
      setIndex(closest);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const onKeyDown = (event) => {
    if (event.target.closest('summary')) return;
    if (event.key === 'ArrowRight' && index < projects.length - 1) {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos"
      onKeyDown={onKeyDown}
      className="mt-7"
    >
      <div
        ref={trackRef}
        className="no-scrollbar relative flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain py-3"
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${project.name}, ${i + 1} de ${projects.length}`}
            className="w-full shrink-0 snap-start"
          >
            <QuestCard project={project} />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(index - 1)}
          disabled={index === 0}
          aria-label="Proyecto anterior"
          className={iconButton}
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>

        <ul className="flex flex-wrap items-center justify-center gap-2">
          {projects.map((project, i) => (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ir a ${project.name}`}
                aria-current={i === index ? 'true' : undefined}
                className={`rounded border px-2.5 py-1.5 font-pixel text-sm transition-colors duration-200 ${
                  i === index
                    ? 'border-accent bg-accent/15 text-fg'
                    : 'border-line text-muted hover:border-accent-text hover:text-fg'
                }`}
              >
                {project.name}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => goTo(index + 1)}
          disabled={index === projects.length - 1}
          aria-label="Proyecto siguiente"
          className={iconButton}
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default ProjectsCarousel;
