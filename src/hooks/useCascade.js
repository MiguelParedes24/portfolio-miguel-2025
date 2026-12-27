import { useEffect, useRef } from 'react';

const STEP_MS = 90;

// Aparición en cascada: cada [data-reveal] se muestra al entrar en pantalla, y los que entran
// juntos se escalonan. El estado oculto solo existe sin reducir movimiento (ver src/index.css).
export const useCascade = () => {
  const ref = useRef(null);

  useEffect(() => {
    const items = ref.current?.querySelectorAll('[data-reveal]') ?? [];
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.setAttribute('data-shown', ''));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, order) => {
            target.style.transitionDelay = `${order * STEP_MS}ms`;
            target.setAttribute('data-shown', '');
            observer.unobserve(target);
          });
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return ref;
};
