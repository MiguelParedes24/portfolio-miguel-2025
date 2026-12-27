import { useCallback, useEffect, useRef, useState } from 'react';
import GuideBubble from '../common/GuideBubble';
import { GUIDE_SAY_EVENT } from '../../hooks/guideSay';
import rappelStrip from '../../assets/images/guide/bajar.webp';
import celebratePose from '../../assets/images/guide/celebrar.webp';

// Personaje guía que baja rapelando por un carril vertical a la derecha, al ritmo del
// scroll (spritesheet de 8 frames de descenso). Los rombos del carril son enlaces a cada sección. El personaje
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
  const [atEnd, setAtEnd] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);
  const [message, setMessage] = useState(null);
  const [ticks, setTicks] = useState([]);
  const [passed, setPassed] = useState(0);
  const [title, setTitle] = useState(null);
  const [epoch, setEpoch] = useState(0);
  const pendingRef = useRef(null);
  const activeRef = useRef(null);
  const titleTimerRef = useRef(0);

  // Título de la sección elegida con un rombo: aparece bajo los pies al llegar a ella.
  const showTitle = useCallback((id) => {
    const target = checkpoints.find((checkpoint) => checkpoint.id === id);
    if (!target) return;
    setTitle(target.label);
    window.clearTimeout(titleTimerRef.current);
    titleTimerRef.current = window.setTimeout(() => setTitle(null), 2600);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia(reducedMotionQuery).matches;
    const rail = railRef.current;
    let lastY = window.scrollY;
    let currentId = null;
    let raf = 0;
    let bubbleTimer = 0;
    let sayTimer = 0;
    let lastSectionAt = 0;
    const said = new Set();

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
      setNearEnd(progress > 0.85);

      let activeIndex = -1;
      checkpoints.forEach(({ id }, index) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) activeIndex = index;
      });
      setPassed(activeIndex + 1);
      const nextId = activeIndex >= 0 ? checkpoints[activeIndex].id : null;
      activeRef.current = nextId;
      if (nextId && nextId === pendingRef.current) {
        pendingRef.current = null;
        showTitle(nextId);
      }
      if (nextId !== currentId) {
        currentId = nextId;
        if (nextId) {
          lastSectionAt = Date.now();
          show(checkpoints[activeIndex].message);
        }
      }

      if (!reduced && y !== lastY) {
        setFrame(Math.floor(y / PX_PER_FRAME) % FRAMES);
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

    // Comentarios de las secciones: esperan 2 s sin nuevas acciones, no se repiten y se
    // descartan si el personaje acaba de hablar por un cambio de sección.
    const onSay = (event) => {
      const text = event.detail;
      window.clearTimeout(sayTimer);
      if (said.has(text)) return;
      sayTimer = window.setTimeout(() => {
        if (Date.now() - lastSectionAt < 3500) return;
        said.add(text);
        show(text);
      }, 2000);
    };

    // Al volver de otra pestaña o de otra página, el navegador puede haber pausado los
    // fotogramas de animación y el personaje quedar sin dibujar: se recalcula todo.
    const refresh = () => {
      window.cancelAnimationFrame(raf);
      raf = 0;
      measureTicks();
      update();
      setEpoch((value) => value + 1);
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh();
    };

    measureTicks();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener(GUIDE_SAY_EVENT, onSay);
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', onVisible);
    const settle = window.setTimeout(measureTicks, 800);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener(GUIDE_SAY_EVENT, onSay);
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', onVisible);
      window.clearTimeout(sayTimer);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(bubbleTimer);
      window.clearTimeout(settle);
      window.clearTimeout(titleTimerRef.current);
    };
  }, [showTitle]);

  const chooseSection = (id) => {
    if (activeRef.current === id) {
      showTitle(id);
      return;
    }
    pendingRef.current = id;
    setTitle(null);
  };

  const greet = () => {
    setMessage('¡Hola! Tocá un rombo para saltar de sección.');
    window.setTimeout(() => setMessage(null), 3200);
  };

  return (
    <nav
      ref={railRef}
      aria-label="Recorrido por secciones"
      style={{ '--p': 0, '--sw': '2.92rem', '--sh': '4.8rem' }}
      className="pointer-events-none fixed bottom-6 right-1 top-20 z-40 w-12 sm:right-3 sm:w-20 sm:[--sh:6.2rem] sm:[--sw:3.77rem]"
    >
      <div aria-hidden="true" className="absolute inset-y-0 right-1.5 w-0.5 bg-accent-text/25" />

      <ul>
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
                title={label}
                onClick={() => chooseSection(id)}
                className="group pointer-events-auto relative flex h-6 w-6 items-center justify-center rounded focus-visible:outline-2"
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 rotate-45 transition-transform duration-200 group-hover:scale-150 group-focus-visible:scale-150 ${
                    index < passed ? 'bg-accent' : 'bg-line'
                  }`}
                />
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
        {message && (
          <GuideBubble
            className="absolute right-full top-1/2 mr-3 w-max max-w-[10rem] -translate-y-1/2 max-sm:hidden"
            tailClassName="hidden"
          >
            {message}
          </GuideBubble>
        )}
        {title && (
          <p
            className={`absolute right-0 whitespace-nowrap rounded border-2 border-accent bg-night px-2 py-0.5 font-pixel text-xs text-[rgb(232_238_255)] sm:text-sm ${
              nearEnd ? 'bottom-full mb-2' : 'top-full mt-2'
            }`}
          >
            {title}
          </p>
        )}
        <div key={epoch} className="relative h-full w-full">
          {atEnd ? (
            <img
              src={celebratePose}
              alt=""
              className="absolute bottom-0 left-1/2 h-[85%] w-auto max-w-none -translate-x-1/2"
            />
          ) : (
            <div
              className="h-full w-full bg-no-repeat"
              style={{
                backgroundImage: `url(${rappelStrip})`,
                backgroundSize: `${FRAMES * 100}% 100%`,
                backgroundPosition: `${(frame / (FRAMES - 1)) * 100}% 0`,
              }}
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default GuideWalker;
