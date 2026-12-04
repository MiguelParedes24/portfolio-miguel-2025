const variants = {
  default: 'border-line bg-surface-2 text-muted',
  accent: 'border-accent-text/40 bg-transparent text-accent-text',
};

// Etiqueta técnica (stack, estado, tipo) en JetBrains Mono.
const Tag = ({ variant = 'default', className = '', children }) => (
  <span
    className={`inline-block rounded border px-2 py-1 font-mono text-xs ${variants[variant]} ${className}`}
  >
    {children}
  </span>
);

export default Tag;
