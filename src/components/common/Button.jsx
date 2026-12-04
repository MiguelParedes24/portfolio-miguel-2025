const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 font-display text-sm font-medium transition-colors duration-200';

const variants = {
  primary: 'bg-amber text-accent-fg hover:bg-amber/85',
  secondary: 'border border-accent-text/60 bg-transparent text-accent-text hover:bg-accent/10',
};

// Renderiza <a> si recibe href y <button> en caso contrario.
const Button = ({ href, variant = 'primary', className = '', children, ...rest }) => {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
};

export default Button;
