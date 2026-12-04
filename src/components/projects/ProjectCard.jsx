import { projectStatuses } from '../../data/projects';
import Tag from '../common/Tag';
import ProjectLinks from './ProjectLinks';

// Tarjeta compacta para proyectos secundarios o todavía no terminados.
const ProjectCard = ({ project }) => (
  <article className="flex flex-col rounded-md border border-line bg-surface p-6 transition duration-200 hover:border-accent-text motion-safe:hover:-translate-y-0.5">
    <div className="flex flex-wrap items-center gap-2">
      <Tag>{project.type}</Tag>
      {project.status && <Tag variant="accent">{projectStatuses[project.status]}</Tag>}
    </div>

    <h3 className="mt-4 text-xl font-bold">{project.name}</h3>
    <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>
    {project.problem && <p className="mt-3">{project.problem}</p>}

    {project.features && (
      <div className="mt-4">
        <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
          {project.featuresLabel ?? 'Funcionalidades'}
        </h4>
        <ul className="flex flex-wrap gap-2">
          {project.features.map((feature) => (
            <li key={feature}>
              <Tag>{feature}</Tag>
            </li>
          ))}
        </ul>
      </div>
    )}

    {project.stack && (
      <div className="mt-4">
        <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
          {project.stackLabel ?? 'Tecnologías'}
        </h4>
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Tag variant="accent">{tech}</Tag>
            </li>
          ))}
        </ul>
      </div>
    )}

    {(project.repo || project.demo) && (
      <div className="mt-5">
        <ProjectLinks project={project} />
      </div>
    )}
  </article>
);

export default ProjectCard;
