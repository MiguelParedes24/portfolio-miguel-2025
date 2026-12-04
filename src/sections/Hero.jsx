import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data/personalData';
import profilePic from '../assets/images/profile/foto-perfil.jpeg';
import Button from '../components/common/Button';
import Tag from '../components/common/Tag';

const socialLinks = [
  { label: 'GitHub', href: personalData.github, icon: Github },
  { label: 'LinkedIn', href: personalData.linkedin, icon: Linkedin },
  { label: 'Correo', href: `mailto:${personalData.email}`, icon: Mail },
];

const Hero = () => (
  <section id="home" className="px-4 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36 lg:px-8">
    <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-12 md:gap-8">
      {/* Presentación */}
      <div className="md:col-span-7">
        <Tag variant="accent">{personalData.status}</Tag>

        <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
          {personalData.name}
        </h1>

        <p className="mt-4 font-mono text-sm text-muted sm:text-base">
          {personalData.title}
          <span aria-hidden="true" className="mx-2 text-steel">/</span>
          {personalData.subtitle}
        </p>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          {personalData.intro}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button href="#projects">Ver proyectos</Button>
          <Button href={personalData.cvPath} variant="secondary" download={personalData.cvFileName}>
            <Download size={16} aria-hidden="true" />
            Descargar CV
          </Button>
        </div>

        <ul className="mt-8 flex items-center gap-3">
          {socialLinks.map(({ label, href, icon }) => {
            const Icon = icon;
            return (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-steel/40 text-fg transition-colors duration-200 hover:border-accent-text hover:text-accent-text"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Fotografía con marco geométrico */}
      <div className="md:col-span-5">
        <div className="relative mx-auto w-full max-w-[16rem] md:ml-auto md:mr-0 md:max-w-sm">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-md border-2 border-accent"
          />
          <img
            src={profilePic}
            alt={`Retrato de ${personalData.name}`}
            width="291"
            height="291"
            className="relative aspect-square w-full rounded-md border border-line object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
