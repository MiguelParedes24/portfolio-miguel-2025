import { useEffect, useRef, useState } from 'react';
import { CodeXml, Menu, X } from 'lucide-react';
import { navLinks } from '../../data/navigation';
import { useActiveSection } from '../../hooks/useActiveSection';
import ThemeToggle from './ThemeToggle';

const sectionIds = navLinks.map((link) => link.href.slice(1));

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const menuButtonRef = useRef(null);

  // Cierra el menú móvil con Escape y devuelve el foco al botón.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5 font-display text-xl font-bold">
          <CodeXml size={22} aria-hidden="true" className="text-accent-text" />
          <span>
            Miguel<span className="text-accent-text">Dev</span>
          </span>
        </a>

        {/* Escritorio */}
        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          <ul className="flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={activeId === link.href.slice(1) ? 'location' : undefined}
                  className="border-b-2 border-transparent py-1 text-sm font-medium text-muted transition-colors duration-200 hover:text-accent-text aria-[current=location]:border-accent-text aria-[current=location]:text-fg"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>

        {/* Móvil */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isOpen}
            aria-controls="menu-movil"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-steel/40 text-fg"
          >
            {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div id="menu-movil" className="border-t border-line bg-bg md:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={activeId === link.href.slice(1) ? 'location' : undefined}
                  className="block rounded-md px-3 py-3 font-medium text-muted transition-colors duration-200 hover:bg-surface hover:text-accent-text aria-[current=location]:bg-surface aria-[current=location]:text-fg"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
