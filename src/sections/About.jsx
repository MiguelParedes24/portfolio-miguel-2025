import { aboutParagraphs, aboutFacts } from '../data/about';
import Section from '../components/common/Section';

const About = () => (
  <Section id="about" eyebrow="Sobre mí" title="Formación, proyectos y lo que estoy aprendiendo">
    <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
      <div className="space-y-5 md:col-span-7">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      <dl className="divide-y divide-line self-start rounded-md border border-line bg-surface md:col-span-5">
        {aboutFacts.map((fact) => (
          <div key={fact.label} className="px-5 py-4">
            <dt className="font-mono text-xs uppercase tracking-widest text-muted">{fact.label}</dt>
            <dd className="mt-1 font-display text-lg font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </Section>
);

export default About;
