import { useEffect, useRef } from 'react';

// Aparición gradual al entrar en pantalla. Sin estado de React: el observer solo
// agrega una clase. El estilo oculto (.reveal) existe únicamente si el usuario no
// pidió reducir el movimiento (ver src/index.css); sin eso el contenido es visible.
const Reveal = ({ as = 'div', className = '', children, ...rest }) => {
  const Component = as;
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) {
      element?.classList.add('is-visible');
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Component ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Component>
  );
};

export default Reveal;
