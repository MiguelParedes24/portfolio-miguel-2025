import { projects } from '../data/projects';
import Section from '../components/common/Section';
import ProjectsCarousel from '../components/projects/ProjectsCarousel';

const Projects = () => (
  <Section id="projects" eyebrow="Tablero de misiones" title="Proyectos">
    <p className="mt-4 max-w-2xl text-lg text-muted">
      La mayoría son sistemas de gestión pensados para ayudar a un cliente a organizar su trabajo.
      Cada proyecto indica si está terminado, en desarrollo o en planificación.
    </p>

    <ProjectsCarousel projects={projects} />
  </Section>
);

export default Projects;
