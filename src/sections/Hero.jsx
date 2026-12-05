import { Download, Github, Linkedin, Mail, TerminalSquare } from 'lucide-react';
import { personalData } from '../data/personalData';
import scene from '../assets/images/hero/escena.webp';
import Button from '../components/common/Button';
import GuideBubble from '../components/common/GuideBubble';

const socialLinks = [
  { label: 'GitHub', href: personalData.github, icon: Github },
  { label: 'LinkedIn', href: personalData.linkedin, icon: Linkedin },
  { label: 'Correo', href: `mailto:${personalData.email}`, icon: Mail },
];

// Parallax sutil con el mouse: solo con puntero fino y sin prefers-reduced-motion.
const handlePointerMove = (event) => {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
  const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  event.currentTarget.style.setProperty('--mx', x.toFixed(3));
  event.currentTarget.style.setProperty('--my', y.toFixed(3));
};

const Hero = () => (
  <section
    id="home"
    onPointerMove={handlePointerMove}
    style={{ '--mx': 0, '--my': 0 }}
    className="relative overflow-hidden bg-[radial-gradient(60%_55%_at_80%_35%,rgb(var(--violet)/0.16),transparent)] pt-16 md:flex md:min-h-[44rem] md:items-center md:pt-20"
  >
    {/* Escena de fondo: a la derecha en escritorio, arriba en móvil. Se funde con el fondo de la página. */}
    <div className="relative md:absolute md:inset-y-0 md:right-0">
      <div className="scene-fade relative aspect-[645/592] w-full md:h-full md:w-auto">
        <img
          src={scene}
          alt="Ilustración pixel art: Miguel sentado en una escalinata frente a una ciudad futurista, con su laptop y una taza de café."
          width="645"
          height="592"
          fetchPriority="high"
          style={{ transform: 'translate(calc(var(--mx) * -10px), calc(var(--my) * -6px)) scale(1.04)' }}
          className="block h-full w-full transition-transform duration-300 ease-out"
        />
        <GuideBubble
          style={{ transform: 'translate(calc(var(--mx) * 6px), calc(var(--my) * 4px))' }}
          className="absolute left-[24%] top-[30%] w-[44%] transition-transform duration-300 ease-out"
        >
          ¡Hola! Acá podés ver mis proyectos.
        </GuideBubble>
      </div>
      <p className="absolute bottom-6 right-3 rounded bg-night/70 px-2 py-0.5 text-xs text-[rgb(200_208_235)]">
        Ilustración conceptual
      </p>
    </div>

    <div className="relative mx-auto -mt-2 w-full max-w-6xl px-4 pb-16 pt-4 max-sm:pr-14 sm:px-6 md:mt-0 md:pt-0 md:pb-0 lg:px-8">
      {/* Presentación */}
      <div className="md:max-w-[28rem] lg:max-w-[32rem]">
        <p className="inline-flex items-center gap-2 rounded-md border border-accent-text/40 px-3 py-1.5 font-pixel text-sm text-accent-text">
          <TerminalSquare size={16} aria-hidden="true" />
          Desarrollador web
        </p>

        <h1 className="mt-5 text-5xl font-bold leading-[1.02] sm:text-6xl">
          Hola, soy <span className="text-accent-text">Miguel.</span>
        </h1>

        <p className="mt-4 font-display text-lg text-muted">
          {personalData.name}
          <span aria-hidden="true" className="mx-2">·</span>
          {personalData.title}
        </p>

        <p className="mt-4 max-w-md leading-relaxed text-muted">{personalData.intro}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Button href="#projects">Ver proyectos</Button>
          <Button href={personalData.cvPath} variant="secondary" download={personalData.cvFileName}>
            <Download size={16} aria-hidden="true" />
            Descargar CV
          </Button>
        </div>

        <ul className="mt-7 flex items-center gap-3">
          {socialLinks.map(({ label, href, icon }) => {
            const Icon = icon;
            return (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-fg transition-colors duration-200 hover:border-accent-text hover:text-accent-text"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;
