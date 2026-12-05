import { aboutParagraphs, aboutFacts } from '../data/about';
import portrait from '../assets/images/profile/retrato-pixel.webp';
import Section from '../components/common/Section';

const About = () => (
  <Section id="about" eyebrow="Perfil" title="Sobre mí">
    <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
      <div className="space-y-5 md:col-span-7">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph} className="text-lg leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="self-start md:col-span-5">
        <img
          src={portrait}
          alt="Retrato pixel art de Miguel con auriculares, frente a una ciudad nocturna"
          width="640"
          height="640"
          loading="lazy"
          className="panel aspect-square w-full max-w-sm object-cover md:max-w-none"
        />
        <dl className="panel mt-4 divide-y divide-line">
          {aboutFacts.map((fact) => (
            <div key={fact.label} className="px-5 py-3">
              <dt className="font-pixel text-sm text-accent-text">{fact.label}</dt>
              <dd className="mt-0.5 font-display text-lg font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </Section>
);

export default About;
