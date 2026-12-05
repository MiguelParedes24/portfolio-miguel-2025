import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import QuestCard from './QuestCard';

// Carrusel de misiones con scroll-snap nativo: el swipe en el celular y la rueda funcionan
// sin JS. La tarjeta central se ve grande y las vecinas más chicas y apagadas (escala y
// opacidad según la distancia al centro, sin re-render). Los botones, los chips y las
// flechas del teclado mueven el scroll; el índice actual se deduce de la posición.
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
    track.scrollTo({ left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let closestDistance = Infinity;
      [...track.children].forEach((slide, i) => {
        const distance = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = i;
        }
        const t = Math.min(1, distance / slide.offsetWidth);
        slide.style.opacity = (1 - 0.55 * t).toFixed(3);
        slide.style.transform = reduced ? '' : `scale(${(1 - 0.1 * t).toFixed(3)})`;
      });
      setIndex(closest);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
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
      className="mt-4"
    >
      <div
        ref={trackRef}
        className="no-scrollbar relative flex snap-x snap-mandatory items-stretch gap-3 overflow-x-auto overscroll-x-contain px-[9%] py-6 md:px-[14%]"
      >
        {projects.map((project, i) => (
          <div
            key={project.id}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${project.name}, ${i + 1} de ${projects.length}`}
            onClickCapture={(event) => {
              if (i === index) return;
              event.preventDefault();
              event.stopPropagation();
              goTo(i);
            }}
            className="w-full shrink-0 snap-center will-change-transform"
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
