import { Database, Monitor, Server, Wrench } from 'lucide-react';
import { skills, skillStatuses } from '../data/skills';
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

const statusOrder = skillStatuses.map((status) => status.id);
const bySlotOrder = (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status);

const Skills = () => (
  <Section id="skills" eyebrow="Inventario" title="Tecnologías">
    <p className="mt-4 max-w-2xl text-lg text-muted">
      Agrupadas según cómo las usé, sin niveles de dominio: no todas tienen el mismo recorrido.
    </p>

    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted" aria-label="Referencias de estado">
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
        return (
          <article
            key={group.id}
            className="panel grid gap-4 p-4 sm:p-5 md:grid-cols-[13rem_1fr] md:items-center"
          >
            <h3 className="flex items-center gap-3 text-xl font-bold">
              {Icon && <Icon size={24} aria-hidden="true" className="shrink-0 text-accent-text" />}
              {group.category}
            </h3>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[...group.items].sort(bySlotOrder).map((item) => {
                const style = slotStyles[item.status];
                return (
                  <li
                    key={item.name}
                    className={`flex min-h-[4.5rem] flex-col justify-center rounded-lg border-2 bg-surface-2 px-3 py-2 ${style.border}`}
                  >
                    <span className="font-semibold leading-tight">{item.name}</span>
                    <span className="mt-1 font-pixel text-xs text-muted">{style.text}</span>
                  </li>
                );
              })}
            </ul>
          </article>
        );
      })}
    </div>
  </Section>
);

export default Skills;
