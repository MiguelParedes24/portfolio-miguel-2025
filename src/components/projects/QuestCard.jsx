import { CalendarDays, Check, CodeXml, GraduationCap, User, Users } from 'lucide-react';
import { projectStatuses } from '../../data/projects';
import Tag from '../common/Tag';
import ProjectLinks from './ProjectLinks';
import ScreenshotGallery from './ScreenshotGallery';

const statusStyles = {
  completed: { icon: Check, className: 'border-accent-text/60 bg-accent/10', iconClass: 'text-accent-text' },
  'in-development': { icon: CodeXml, className: 'border-amber/70 bg-amber/15', iconClass: 'text-amber' },
  planned: { icon: CalendarDays, className: 'border-violet/60 bg-violet/15', iconClass: 'text-violet' },
};

const typeIcon = (type) => {
  if (type.includes('equipo')) return Users;
  if (type.includes('académico')) return GraduationCap;
  return User;
};

const Badge = ({ icon, className = '', iconClass = '', children }) => {
  const Icon = icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border px-2 py-1 font-pixel text-sm text-fg ${className}`}
    >
      <Icon size={14} aria-hidden="true" className={iconClass} />
      {children}
    </span>
  );
};

const DetailTitle = ({ children }) => (
  <p className="font-pixel text-sm text-accent-text">{children}</p>
);

// Misión del Tablero: icono, nombre, estado, resumen y portada ilustrada.
// El detalle (problema, alcance y capturas) queda en un <details> nativo.
const QuestCard = ({ project }) => {
  const status = project.status ? statusStyles[project.status] : null;
  const hasDetails = project.problem || project.features || project.learned || project.screenshots?.length;

  return (
    <article className="panel h-full overflow-hidden transition duration-200 hover:border-accent-text motion-safe:hover:-translate-y-0.5 md:grid md:grid-cols-[1fr_minmax(0,15rem)] lg:grid-cols-[1fr_minmax(0,22rem)]">
      {project.cover && (
        <img
          src={project.cover}
          alt=""
          width="424"
          height="138"
          loading="lazy"
          className="cover-fade h-32 w-full object-cover sm:h-40 md:order-2 md:h-auto md:self-start"
        />
      )}

      <div className="relative flex gap-4 p-4 sm:p-5 md:order-1">
        {project.icon && (
          <img
            src={project.icon}
            alt=""
            width="130"
            height="116"
            loading="lazy"
            className="hidden h-20 w-auto shrink-0 self-start rounded-lg sm:block"
          />
        )}

        <div className="min-w-0 flex-1">
          <h3 className="border-l-4 border-accent pl-3 text-xl font-bold md:text-2xl">{project.name}</h3>
          <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>

          <div className="mt-3 flex flex-wrap gap-2">
            <Badge icon={typeIcon(project.type)} className="border-violet/60 bg-violet/15" iconClass="text-violet">
              {project.type}
            </Badge>
            {status && (
              <Badge icon={status.icon} className={status.className} iconClass={status.iconClass}>
                {projectStatuses[project.status]}
              </Badge>
            )}
          </div>

          {project.role && (
            <p className="mt-4 text-sm">
              <span className="font-semibold">Mi participación: </span>
              {project.role}
            </p>
          )}

          {project.stack && (
            <div className="mt-4">
              <DetailTitle>{project.stackLabel ?? 'Tecnologías'}</DetailTitle>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag variant="accent">{tech}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {hasDetails && (
            <details className="group mt-4">
              <summary className="inline-flex min-h-[2.75rem] cursor-pointer items-center gap-2 rounded font-pixel text-sm text-accent-text underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text">
                <span className="group-open:hidden">Ver detalles</span>
                <span className="hidden group-open:inline">Ocultar detalles</span>
              </summary>
              <div className="mt-3 space-y-4">
                {project.problem && (
                  <div>
                    <DetailTitle>Problema que resuelve</DetailTitle>
                    <p className="mt-1">{project.problem}</p>
                  </div>
                )}
                {project.learned && (
                  <div>
                    <DetailTitle>Qué aprendí</DetailTitle>
                    <p className="mt-1">{project.learned}</p>
                  </div>
                )}
                <ScreenshotGallery project={project} />
                {project.features && (
                  <div>
                    <DetailTitle>{project.featuresLabel ?? 'Funcionalidades'}</DetailTitle>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {project.features.map((feature) => (
                        <li key={feature}>
                          <Tag>{feature}</Tag>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </details>
          )}

          {(project.repo || project.demo) && (
            <div className="mt-5">
              <ProjectLinks project={project} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default QuestCard;
