import { projectStatuses } from '../../data/projects';

// Si el proyecto tiene captura real (`image`) la muestra. Si no, una composición
// decorativa con el nombre y el estado: no simula capturas ni funcionalidades.
const ProjectVisual = ({ project, className = '' }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`Captura de ${project.name}`}
        className={`w-full rounded-md border border-line object-cover ${className}`}
      />
    );
  }

  const status = project.status ? projectStatuses[project.status] : project.type;

  return (
    <div
      aria-hidden="true"
      className={`flex flex-col justify-between overflow-hidden rounded-md border border-line bg-surface-2 p-5 font-mono text-xs text-muted ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-steel/60" />
        <span className="h-2 w-2 rounded-full bg-steel/60" />
        <span className="h-2 w-2 rounded-full bg-accent" />
      </div>
      <div>
        <p className="text-accent-text">~/proyectos/</p>
        <p className="mt-1 break-all font-display text-2xl font-bold text-fg">{project.id}</p>
        <p className="mt-3">{status}</p>
      </div>
    </div>
  );
};

export default ProjectVisual;
