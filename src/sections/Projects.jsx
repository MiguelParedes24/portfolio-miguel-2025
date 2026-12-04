import { projects } from '../data/projects';
import Section from '../components/common/Section';
import FeaturedProjectCard from '../components/projects/FeaturedProjectCard';
import ProjectCard from '../components/projects/ProjectCard';

const featured = projects.filter((project) => project.kind === 'featured');
const secondary = projects.filter((project) => project.kind === 'secondary');

const Projects = () => (
  <Section id="projects" eyebrow="Proyectos" title="Proyectos">
    <p className="mt-4 max-w-2xl text-lg text-muted">
      La mayoría son sistemas de gestión pensados para ayudar a un cliente a organizar su trabajo.
    </p>

    <div className="mt-10 space-y-6">
      {featured.map((project) => (
        <FeaturedProjectCard key={project.id} project={project} />
      ))}
    </div>

    {secondary.length > 0 && (
      <div className="mt-16">
        <h3 className="text-2xl font-bold">En desarrollo y planificación</h3>
        <p className="mt-2 max-w-2xl text-muted">
          Proyectos que todavía no están terminados: todavía no tienen demo ni capturas.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {secondary.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    )}
  </Section>
);

export default Projects;
