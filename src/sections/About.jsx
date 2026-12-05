import { useRef, useState } from 'react';
import { aboutTabs, aboutFacts } from '../data/about';
import { guideSay } from '../hooks/guideSay';
import portrait from '../assets/images/profile/retrato-pixel.webp';
import photo from '../assets/images/profile/foto-perfil.jpeg';
import Section from '../components/common/Section';

const About = () => {
  const [activeId, setActiveId] = useState(aboutTabs[0].id);
  const tabRefs = useRef({});

  const select = (tab, { focus = false } = {}) => {
    if (tab.id !== activeId) guideSay(tab.comment);
    setActiveId(tab.id);
    if (focus) tabRefs.current[tab.id]?.focus();
  };

  const onKeyDown = (event, index) => {
    const last = aboutTabs.length - 1;
    const moves = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(aboutTabs[moves[event.key]], { focus: true });
  };

  return (
    <Section id="about" eyebrow="Perfil" title="Sobre mí">
      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <div role="tablist" aria-label="Sobre mí" className="flex flex-wrap gap-2">
            {aboutTabs.map((tab, index) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`about-tab-${tab.id}`}
                  aria-selected={selected}
                  aria-controls={`about-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(tab)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`rounded-lg border-2 px-3 py-1.5 font-pixel text-base transition-colors ${
                    selected
                      ? 'border-accent bg-accent/15 text-fg'
                      : 'border-line text-muted hover:border-accent-text/60 hover:text-fg'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Todos los paneles comparten la misma celda: la altura es la del más largo y no salta al cambiar. */}
          <div className="panel mt-4 grid p-5 sm:p-6">
            {aboutTabs.map((tab) => (
              <div
                key={tab.id}
                role="tabpanel"
                id={`about-panel-${tab.id}`}
                aria-labelledby={`about-tab-${tab.id}`}
                className={`col-start-1 row-start-1 ${tab.id === activeId ? '' : 'invisible'}`}
              >
                <p className="text-lg leading-relaxed text-muted">{tab.text}</p>
              </div>
            ))}
          </div>

          <figure className="mt-4 flex items-center gap-4">
            <img
              src={photo}
              alt="Foto de Miguel Paredes"
              width="291"
              height="291"
              loading="lazy"
              className="h-24 w-24 rounded-lg border-2 border-line object-cover"
            />
            <figcaption className="font-display text-lg font-medium">
              Miguel Paredes
              <span className="block font-pixel text-sm font-normal text-accent-text">Argentina</span>
            </figcaption>
          </figure>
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
};

export default About;
