import { useState } from 'react';
import { Database, Monitor, Server, Wrench } from 'lucide-react';
import { skills, skillStatuses } from '../data/skills';
import { projects } from '../data/projects';
import { guideSay } from '../hooks/guideSay';
import Section from '../components/common/Section';

const categoryIcons = { frontend: Monitor, backend: Server, databases: Database, tools: Wrench };

// Estilo del casillero según el estado. El estado también se escribe en texto,
// así que no depende solo del color ni del borde.
const slotStyles = {
  used: { border: 'border-accent-text/70', dot: 'bg-accent', text: 'Usada' },
  wip: { border: 'border-amber/80', dot: 'bg-amber', text: 'En desarrollo' },
  learning: { border: 'border-dashed border-violet/80', dot: 'bg-violet', text: 'Aprendiendo' },
  knowledge: { border: 'border-dashed border-line', dot: 'bg-muted', text: 'Conocimiento' },
};

// Qué dice el panel de inspección cuando la tecnología no aparece en ningún proyecto.
const statusNotes = {
  used: 'Usada en proyectos.',
  wip: 'Se usa en un proyecto que sigue en desarrollo.',
  learning: 'La estoy aprendiendo en el curso actual.',
  knowledge: 'Conocimiento académico o teórico, sin proyecto propio.',
};

// Lo que dice el personaje cuando no hay proyectos que nombrar.
const statusComments = {
  used: 'La usé en proyectos.',
  wip: 'La uso en un proyecto en desarrollo.',
  learning: 'La estoy aprendiendo.',
  knowledge: 'La conozco, sin proyecto propio.',
};

const statusOrder = skillStatuses.map((status) => status.id);
const bySlotOrder = (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);

// Proyectos donde aparece una tecnología, tomados de los stacks de projects.js.
// Si el stack es "previsto" (stackLabel), no se cuenta como uso real.
const projectsUsing = (skillName) => {
  const withSkill = projects.filter((project) => project.stack?.includes(skillName));
  return {
    built: withSkill.filter((project) => !project.stackLabel),
    planned: withSkill.filter((project) => project.stackLabel),
  };
};

const joinNames = (list) => {
  const names = list.map((project) => project.name);
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} y ${names.at(-1)}` : names[0];
};

const InspectPanel = ({ item }) => {
  const { built, planned } = projectsUsing(item.name);
  const style = slotStyles[item.status];
  return (
    <div
      role="region"
      aria-label={`Detalle de ${item.name}`}
      className="rounded-lg border-2 border-accent/60 bg-surface-2 p-4 md:col-span-2"
    >
      <p className="flex items-center gap-2 font-display text-lg font-bold">
        <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-sm ${style.dot}`} />
        {item.name}
        <span className="font-pixel text-sm font-normal text-muted">{style.text}</span>
      </p>
      <p className="mt-2 text-muted">{item.note ?? statusNotes[item.status]}</p>
      {built.length > 0 && (
        <p className="mt-2">
          <span className="font-pixel text-sm text-accent-text">Aparece en</span>{' '}
          <span className="font-medium">{joinNames(built)}</span>
        </p>
      )}
      {planned.length > 0 && (
        <p className="mt-2">
          <span className="font-pixel text-sm text-accent-text">Stack previsto en</span>{' '}
          <span className="font-medium">{joinNames(planned)}</span>
        </p>
      )}
    </div>
  );
};

const Skills = () => {
  const [selected, setSelected] = useState(null);

  const toggle = (item) => {
    if (selected === item.name) {
      setSelected(null);
      return;
    }
    setSelected(item.name);
    const { built } = projectsUsing(item.name);
    guideSay(built.length > 0 ? `${item.name}: ${joinNames(built)}.` : statusComments[item.status]);
  };

  return (
    <Section id="skills" eyebrow="Inventario" title="Tecnologías">
      <p data-reveal className="mt-4 max-w-2xl text-lg text-muted">
        Agrupadas según cómo las usé, sin niveles de dominio: no todas tienen el mismo recorrido. Tocá una para ver dónde
        aparece.
      </p>

      <ul data-reveal className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted" aria-label="Referencias de estado">
        {skillStatuses.map((status) => (
          <li key={status.id} className="flex items-center gap-2">
            <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-sm ${slotStyles[status.id].dot}`} />
            {status.label}
          </li>
        ))}
      </ul>

      <div className="mt-8 space-y-4">
        {skills.map((group) => {
          const Icon = categoryIcons[group.id];
          const selectedItem = group.items.find((item) => item.name === selected);
          return (
            <article
              key={group.id}
              data-reveal
              className="panel grid gap-4 p-4 sm:p-5 md:grid-cols-[13rem_1fr] md:items-center"
            >
              <h3 className="flex items-center gap-3 text-xl font-bold">
                {Icon && <Icon size={24} aria-hidden="true" className="shrink-0 text-accent-text" />}
                {group.category}
              </h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {[...group.items].sort(bySlotOrder).map((item) => {
                  const style = slotStyles[item.status];
                  const isSelected = item.name === selected;
                  return (
                    <li key={item.name} className="flex">
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggle(item)}
                        className={`flex min-h-[4.5rem] w-full flex-col justify-center rounded-lg border-2 bg-surface-2 px-3 py-2 text-left transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${style.border} ${
                          isSelected ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface' : ''
                        }`}
                      >
                        <span className="font-semibold leading-tight">{item.name}</span>
                        <span className="mt-1 font-pixel text-xs text-muted">{style.text}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {selectedItem && <InspectPanel item={selectedItem} />}
            </article>
          );
        })}
      </div>
    </Section>
  );
};

export default Skills;
