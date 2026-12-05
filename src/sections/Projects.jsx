import { projects } from '../data/projects';
import Section from '../components/common/Section';
import QuestCard from '../components/projects/QuestCard';

const Projects = () => (
  <Section id="projects" eyebrow="Tablero de misiones" title="Proyectos">
    <p className="mt-4 max-w-2xl text-lg text-muted">
      La mayoría son sistemas de gestión pensados para ayudar a un cliente a organizar su trabajo.
      Cada proyecto indica si está terminado, en desarrollo o en planificación.
    </p>
    <p className="mt-2 text-sm text-muted">Las ilustraciones son conceptuales, no capturas de los proyectos.</p>

    <div className="mt-10 space-y-5">
      {projects.map((project) => (
        <QuestCard key={project.id} project={project} />
      ))}
    </div>
  </Section>
);

export default Projects;
