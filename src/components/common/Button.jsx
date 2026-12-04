const base =
  'inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 font-display text-sm font-medium transition-colors duration-200';

const variants = {
  primary: 'bg-accent text-accent-fg hover:bg-accent/85',
  secondary: 'border border-steel/50 bg-transparent text-fg hover:border-accent-text hover:text-accent-text',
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
