import { useEffect, useRef, useState } from 'react';
import GuideBubble from '../common/GuideBubble';
import walkStrip from '../../assets/images/guide/caminar.webp';
import idlePose from '../../assets/images/guide/idle.webp';
import celebratePose from '../../assets/images/guide/celebrar.webp';

// Personaje guía que acompaña el scroll por un carril inferior, como barra de progreso.
// Es decorativo (aria-hidden): no cambia el contenido ni el foco. El estado de React
// solo cambia al cambiar de fotograma, de pose o de globo; el avance usa una variable CSS.
const checkpoints = [
  { id: 'about', message: 'Un poco sobre mí.' },
  { id: 'skills', message: 'Este es mi inventario.' },
  { id: 'projects', message: 'Estas son mis misiones.' },
  { id: 'experience', message: 'Mi recorrido.' },
  { id: 'contact', message: '¿Hablamos?' },
];

const FRAMES = 8;
const PX_PER_FRAME = 48;
const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

const GuideWalker = () => {
  const railRef = useRef(null);
  const [frame, setFrame] = useState(0);
  const [moving, setMoving] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const [onRight, setOnRight] = useState(false);
  const [message, setMessage] = useState(null);
  const [ticks, setTicks] = useState([]);
  const [passed, setPassed] = useState(0);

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
      setOnRight(progress > 0.5);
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
        setFacingLeft(y < lastY);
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
    setMessage('¡Hola! Seguí bajando.');
    window.setTimeout(() => setMessage(null), 2800);
  };

  return (
    <div
      ref={railRef}
      aria-hidden="true"
      style={{ '--p': 0, '--sw': '2.1rem' }}
      className="pointer-events-none fixed inset-x-3 bottom-1 z-40 h-16 sm:inset-x-6 sm:h-20 sm:[--sw:2.6rem]"
    >
      <div className="absolute inset-x-0 bottom-1 h-0.5 bg-accent-text/25" />
      {ticks.map((tick, index) => (
        <span
          key={checkpoints[index].id}
          style={{ left: `${tick * 100}%` }}
          className={`absolute bottom-0 h-2 w-2 -translate-x-1/2 rotate-45 ${
            index < passed ? 'bg-accent' : 'bg-line'
          }`}
        />
      ))}

      <div
        onClick={greet}
        style={{ left: 'calc(var(--p) * (100% - var(--sw)))', width: 'var(--sw)' }}
        className="pointer-events-auto absolute bottom-1.5 h-14 cursor-pointer sm:h-[4.5rem]"
      >
        {message && (
          <GuideBubble
            className={`absolute bottom-full mb-3 w-max max-w-[11rem] ${onRight ? 'right-0' : 'left-0'}`}
            tailClassName={onRight ? 'right-4' : 'left-4'}
          >
            {message}
          </GuideBubble>
        )}
        <div className={`relative h-full w-full ${facingLeft ? '-scale-x-100' : ''}`}>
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
    </div>
  );
};

export default GuideWalker;
