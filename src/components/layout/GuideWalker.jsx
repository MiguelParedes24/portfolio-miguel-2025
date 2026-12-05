import { useEffect, useRef, useState } from 'react';
import GuideBubble from '../common/GuideBubble';
import walkStrip from '../../assets/images/guide/caminar.webp';
import idlePose from '../../assets/images/guide/idle.webp';
import celebratePose from '../../assets/images/guide/celebrar.webp';

// Personaje guía que baja por un carril vertical a la derecha, pegado a la "pared",
// al ritmo del scroll. Los rombos del carril son enlaces a cada sección. El personaje
// es decorativo (aria-hidden); el estado de React solo cambia al cambiar de fotograma,
// de pose o de globo: el avance usa una variable CSS.
const checkpoints = [
  { id: 'about', label: 'Sobre mí', message: 'Un poco sobre mí.' },
  { id: 'skills', label: 'Tecnologías', message: 'Este es mi inventario.' },
  { id: 'projects', label: 'Proyectos', message: 'Estas son mis misiones.' },
  { id: 'experience', label: 'Trayectoria', message: 'Mi recorrido.' },
  { id: 'contact', label: 'Contacto', message: '¿Hablamos?' },
];

const FRAMES = 8;
const PX_PER_FRAME = 48;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const GuideWalker = () => {
  const railRef = useRef(null);
  const [frame, setFrame] = useState(0);
  const [moving, setMoving] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [message, setMessage] = useState(null);
  const [ticks, setTicks] = useState([]);
  const [passed, setPassed] = useState(0);
  const [labelOpen, setLabelOpen] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia(reducedMotionQuery).matches;
    const rail = railRef.current;
    let lastY = window.scrollY;
    let currentId = null;
    let raf = 0;
    let stopTimer = 0;
    let bubbleTimer = 0;

    const show = (text) => {
      setMessage(text);
      window.clearTimeout(bubbleTimer);
      bubbleTimer = window.setTimeout(() => setMessage(null), 2800);
    };

    const measureTicks = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      setTicks(
        checkpoints.map(({ id }) => {
          const el = document.getElementById(id);
          return el ? Math.min(1, Math.max(0, (el.offsetTop - window.innerHeight * 0.4) / max)) : 0;
        }),
      );
    };

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      if (!reduced) rail.style.setProperty('--p', progress.toFixed(4));
      setAtEnd(progress > 0.985);

      let activeIndex = -1;
      checkpoints.forEach(({ id }, index) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) activeIndex = index;
      });
      setPassed(activeIndex + 1);
      const nextId = activeIndex >= 0 ? checkpoints[activeIndex].id : null;
      if (nextId !== currentId) {
        currentId = nextId;
        if (nextId) show(checkpoints[activeIndex].message);
      }

      if (!reduced && y !== lastY) {
        setFrame(Math.floor(y / PX_PER_FRAME) % FRAMES);
        setMoving(true);
        window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => setMoving(false), 160);
      }
      lastY = y;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    const onResize = () => {
      measureTicks();
      onScroll();
    };

    measureTicks();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const settle = window.setTimeout(measureTicks, 800);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(stopTimer);
      window.clearTimeout(bubbleTimer);
      window.clearTimeout(settle);
    };
  }, []);

  const greet = () => {
    setMessage('¡Hola! Tocá un rombo para saltar de sección.');
    window.setTimeout(() => setMessage(null), 3200);
  };

  return (
    <nav
      ref={railRef}
      aria-label="Recorrido por secciones"
      style={{ '--p': 0, '--sw': '1.7rem', '--sh': '3.1rem' }}
      className="pointer-events-none fixed bottom-6 right-1 top-20 z-40 w-10 sm:right-3 sm:w-14 sm:[--sh:5.4rem] sm:[--sw:2.98rem]"
    >
      <div aria-hidden="true" className="absolute inset-y-0 right-1.5 w-0.5 bg-accent-text/25" />

      {/* Mientras se ve el nombre de un rombo, el globo del personaje se oculta para no superponerse. */}
      <ul
        onPointerOver={() => setLabelOpen(true)}
        onPointerOut={() => setLabelOpen(false)}
        onFocus={() => setLabelOpen(true)}
        onBlur={() => setLabelOpen(false)}
      >
        {ticks.map((tick, index) => {
          const { id, label } = checkpoints[index];
          return (
            <li
              key={id}
              style={{ top: `calc(${tick} * (100% - var(--sh)) + var(--sh) / 2)` }}
              className="absolute right-0 -translate-y-1/2"
            >
              <a
                href={`#${id}`}
                aria-label={`Ir a ${label}`}
                className="group pointer-events-auto relative flex h-6 w-6 items-center justify-center rounded focus-visible:outline-2"
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rotate-45 transition-transform duration-200 group-hover:scale-150 group-focus-visible:scale-150 ${
                    index < passed ? 'bg-accent' : 'bg-line'
                  }`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-full mr-2 hidden whitespace-nowrap rounded border border-accent bg-night px-2 py-0.5 font-pixel text-xs text-[rgb(232_238_255)] group-hover:block group-focus-visible:block"
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <div
        aria-hidden="true"
        onClick={greet}
        style={{ top: 'calc(var(--p) * (100% - var(--sh)))', width: 'var(--sw)', height: 'var(--sh)' }}
        className="pointer-events-auto absolute right-3 cursor-pointer"
      >
        {message && !labelOpen && (
          <GuideBubble
            className="absolute right-full top-1/2 mr-3 w-max max-w-[10rem] -translate-y-1/2"
            tailClassName="hidden"
          >
            {message}
          </GuideBubble>
        )}
        <div className="relative h-full w-full">
          {moving ? (
            <div
              className="h-full w-full bg-no-repeat"
              style={{
                backgroundImage: `url(${walkStrip})`,
                backgroundSize: `${FRAMES * 100}% 100%`,
                backgroundPosition: `${(frame / (FRAMES - 1)) * 100}% 0`,
              }}
            />
          ) : (
            <img
              src={atEnd ? celebratePose : idlePose}
              alt=""
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default GuideWalker;
