import { ArrowUpRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { personalData } from '../data/personalData';
import Section from '../components/common/Section';

const contactLinks = [
  { label: 'Correo', value: personalData.email, href: `mailto:${personalData.email}`, icon: Mail },
  { label: 'LinkedIn', value: 'miguel-paredes-it', href: personalData.linkedin, icon: Linkedin },
  { label: 'GitHub', value: 'MiguelParedes24', href: personalData.github, icon: Github },
  {
    label: 'Curriculum Vitae',
    value: 'Descargar CV (PDF)',
    href: personalData.cvPath,
    icon: Download,
    download: personalData.cvFileName,
  },
];

const Contact = () => (
  <Section id="contact" eyebrow="Siguiente paso" title="Contacto">
    <p data-reveal className="mt-4 max-w-2xl text-lg text-muted">
      Estoy buscando mi primera posición Trainee/Junior. El correo o LinkedIn son la forma más
      directa de contactarme.
    </p>

    <ul className="mt-10 grid gap-4 sm:grid-cols-2">
      {contactLinks.map((link) => {
        const Icon = link.icon;
        const isExternal = link.href.startsWith('http');
        return (
          <li key={link.label} data-reveal className="min-w-0">
            <a
              href={link.href}
              {...(link.download ? { download: link.download } : {})}
              {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-3 panel p-4 transition sm:gap-4 sm:p-5 duration-200 hover:border-accent-text motion-safe:hover:-translate-y-0.5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-surface-2 text-accent-text">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-pixel text-sm text-accent-text">
                  {link.label}
                </span>
                <span className="block text-sm font-medium [overflow-wrap:anywhere] sm:text-base">
                  {/* Salto permitido después de la @ para que el correo no se corte a mitad de palabra */}
                  {link.value.replace('@', '@​')}
                </span>
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="shrink-0 text-muted transition-colors duration-200 group-hover:text-accent-text"
              />
            </a>
          </li>
        );
      })}
    </ul>
  </Section>
);

export default Contact;
