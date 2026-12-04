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

const Hero = () => (
  <section
    id="home"
    className="bg-[radial-gradient(60%_55%_at_80%_35%,rgb(var(--violet)/0.16),transparent)] px-4 pb-16 pt-24 sm:px-6 md:pb-24 md:pt-28 lg:px-8"
  >
    <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-12 md:gap-10">
      {/* Escena con personaje guía */}
      <div className="md:order-last md:col-span-6">
        <div className="panel relative overflow-hidden p-1.5">
          <img
            src={scene}
            alt="Ilustración pixel art: Miguel sentado en una escalinata frente a una ciudad futurista, con su laptop y una taza de café."
            width="645"
            height="592"
            fetchPriority="high"
            className="block h-auto w-full rounded-lg"
          />
          <GuideBubble className="absolute left-[24%] top-[30%] w-[44%]">
            ¡Hola! Acá podés ver mis proyectos.
          </GuideBubble>
        </div>
        <p className="mt-2 text-right text-xs text-muted">Ilustración conceptual</p>
      </div>

      {/* Presentación */}
      <div className="md:col-span-6">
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
