import { skills, skillStatuses } from '../data/skills';
import Section from '../components/common/Section';
import Tag from '../components/common/Tag';

const Skills = () => (
  <Section id="skills" eyebrow="Tecnologías" title="Stack y áreas de aprendizaje">
    <p className="mt-4 max-w-2xl text-muted">
      Agrupadas según cómo las usé, sin niveles de dominio: no todas tienen el mismo recorrido.
    </p>

    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {skills.map((group) => (
        <article key={group.id} className="rounded-md border border-line bg-surface p-6">
          <h3 className="text-xl font-bold">{group.category}</h3>

          <div className="mt-5 space-y-5">
            {skillStatuses.map((status) => {
              const items = group.items.filter((item) => item.status === status.id);
              if (items.length === 0) return null;
              return (
                <div key={status.id}>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
                    {status.label}
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item.name}>
                        <Tag variant={status.id === 'learning' ? 'accent' : 'default'}>
                          {item.name}
                        </Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default Skills;
