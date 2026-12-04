import { experience } from '../data/experience';
import Section from '../components/common/Section';
import Tag from '../components/common/Tag';

const Experience = () => (
  <Section id="experience" eyebrow="Trayectoria" title="Formación y experiencia">
    <ol className="mt-10 max-w-3xl border-l border-line">
      {experience.map((item) => (
        <li key={item.id} className="relative pb-10 pl-8 last:pb-0">
          <span
            aria-hidden="true"
            className="absolute -left-px top-1.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-bg bg-accent"
          />
          <div className="flex flex-wrap items-center gap-3">
            <Tag variant={item.type === 'Laboral' ? 'default' : 'accent'}>{item.type}</Tag>
            <span className="font-mono text-sm text-muted">{item.period}</span>
          </div>
          <h3 className="mt-3 text-xl font-bold">{item.role}</h3>
          <p className="mt-1 font-medium text-muted">{item.place}</p>
          {item.desc && <p className="mt-3 leading-relaxed text-muted">{item.desc}</p>}
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
