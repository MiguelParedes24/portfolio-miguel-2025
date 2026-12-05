import { ExternalLink, Github } from 'lucide-react';
import Button from '../common/Button';

// Botones de repositorio y demo. No renderiza nada si el proyecto no tiene enlaces.
const ProjectLinks = ({ project }) => {
  if (!project.repo && !project.demo) return null;

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {project.repo && (
          <Button href={project.repo} variant="secondary" aria-label={`Código de ${project.name} en GitHub`}>
            <Github size={16} aria-hidden="true" />
            Código
          </Button>
        )}
        {project.demo && (
          <Button href={project.demo} aria-label={`Demo en vivo de ${project.name}`}>
            <ExternalLink size={16} aria-hidden="true" />
            Demo en vivo
          </Button>
        )}
      </div>
      {project.demo && project.demoNote && (
        <p className="mt-3 text-sm text-muted">{project.demoNote}</p>
      )}
      {project.demo && project.demoAccess && (
        <p className="mt-2 text-sm text-muted">
          {project.demoAccess.label}:{' '}
          <code className="select-all rounded bg-surface-2 px-1.5 py-0.5 text-fg">{project.demoAccess.user}</code>
          {' · Contraseña: '}
          <code className="select-all rounded bg-surface-2 px-1.5 py-0.5 text-fg">{project.demoAccess.pass}</code>
        </p>
      )}
    </div>
  );
};

export default ProjectLinks;
