// Encabezado de sección: etiqueta técnica + título (h2).
const SectionHeading = ({ id, eyebrow, title, className = '' }) => (
  <div className={className}>
    {eyebrow && (
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-accent-text">
        {eyebrow}
      </p>
    )}
    <h2 id={id} className="text-3xl font-bold md:text-4xl">{title}</h2>
  </div>
);

export default SectionHeading;
