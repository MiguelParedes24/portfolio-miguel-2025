import { projectStatuses } from '../../data/projects';
import Tag from '../common/Tag';
import ProjectLinks from './ProjectLinks';
import ProjectVisual from './ProjectVisual';

const FeaturedProjectCard = ({ project }) => (
  <article className="grid gap-6 rounded-md border border-line bg-surface p-5 transition duration-200 hover:border-accent-text motion-safe:hover:-translate-y-0.5 md:grid-cols-12 md:gap-8 md:p-6">
    <ProjectVisual project={project} className="min-h-40 md:col-span-4" />

    <div className="flex flex-col md:col-span-8">
      <div className="flex flex-wrap items-center gap-2">
        <Tag>{project.type}</Tag>
        {project.status && <Tag variant="accent">{projectStatuses[project.status]}</Tag>}
      </div>

      <h3 className="mt-4 text-2xl font-bold">{project.name}</h3>
      <p className="mt-2 leading-relaxed text-muted">{project.summary}</p>

      <dl className="mt-5 space-y-4">
        {project.problem && (
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">Problema que resuelve</dt>
            <dd className="mt-1">{project.problem}</dd>
          </div>
        )}
        {project.features && (
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">
              {project.featuresLabel ?? 'Funcionalidades'}
            </dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <Tag>{feature}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
        {project.role && (
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">Mi participación</dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
        )}
        {project.stack && (
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">
              {project.stackLabel ?? 'Tecnologías'}
            </dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag variant="accent">{tech}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        )}
      </dl>

      {(project.repo || project.demo) && (
        <div className="mt-6">
          <ProjectLinks project={project} />
        </div>
      )}
    </div>
  </article>
);

export default FeaturedProjectCard;
