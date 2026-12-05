import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

// Galería de capturas reales de un proyecto: miniaturas que abren un <dialog> modal.
// El <dialog> nativo ya resuelve el foco, Esc y el fondo inerte; acá solo se agregan las flechas.
const ScreenshotGallery = ({ project }) => {
  const shots = project.screenshots;
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  if (!shots?.length) return null;

  const open = (next) => {
    setIndex(next);
    dialogRef.current?.showModal();
  };
  const move = (step) => setIndex((current) => (current + step + shots.length) % shots.length);
  const shot = shots[index];

  const onKeyDown = (event) => {
    // Evita que las flechas muevan el carrusel que está detrás.
    event.stopPropagation();
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  };

  const iconButton =
    'flex h-11 w-11 items-center justify-center rounded-lg border-2 border-line bg-surface text-fg transition-colors hover:border-accent-text';

  return (
    <div>
      <p className="font-pixel text-sm text-accent-text">Capturas</p>
      <ul className="mt-2 flex flex-wrap gap-3">
        {shots.map((item, position) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => open(position)}
              aria-label={`Ampliar captura ${position + 1} de ${shots.length}: ${item.alt}`}
              className="block overflow-hidden rounded-lg border-2 border-line transition-colors hover:border-accent-text"
            >
              <img src={item.src} alt="" loading="lazy" className="h-20 w-32 object-cover object-top" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={`Capturas de ${project.name}`}
        onKeyDown={onKeyDown}
        onClick={(event) => event.target === dialogRef.current && dialogRef.current.close()}
        className="m-auto w-[min(60rem,94vw)] rounded-xl border-2 border-line bg-surface p-3 text-fg backdrop:bg-night/80 sm:p-4"
      >
        <img src={shot.src} alt={shot.alt} className="max-h-[70vh] w-full rounded-lg object-contain" />
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-sm text-muted" aria-live="polite">
            {shot.alt} ({index + 1} de {shots.length})
          </p>
          <div className="flex shrink-0 gap-2">
            {shots.length > 1 && (
              <>
                <button type="button" onClick={() => move(-1)} aria-label="Captura anterior" className={iconButton}>
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => move(1)} aria-label="Captura siguiente" className={iconButton}>
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar" className={iconButton}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default ScreenshotGallery;
