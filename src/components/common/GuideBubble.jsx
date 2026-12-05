// Globo de diálogo del personaje guía. El padre lo posiciona (className con absolute o relative).
const GuideBubble = ({ className = '', tailClassName = 'left-4', style, children }) => (
  <p
    style={style}
    className={`rounded-md border-2 border-accent bg-night px-3 py-2 font-pixel text-xs leading-snug text-[rgb(232_238_255)] shadow-[0_0_18px_-4px_rgb(var(--accent)/0.6)] sm:text-sm ${className}`}
  >
    {children}
    <span
      aria-hidden="true"
      className={`absolute -bottom-[9px] ${tailClassName} h-4 w-4 rotate-45 border-b-2 border-r-2 border-accent bg-night`}
    />
  </p>
);

export default GuideBubble;
