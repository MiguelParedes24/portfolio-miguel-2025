/** @type {import('tailwindcss').Config} */

// Los colores se definen como variables CSS (src/index.css) para que cada tema
// tenga sus propias superficies. Formato "R G B" para soportar opacidad: bg-accent/20.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: token('bg'),
        surface: token('surface'),
        'surface-2': token('surface-2'),
        fg: token('fg'),
        muted: token('muted'),
        line: token('line'),
        steel: token('steel'),
        amber: token('amber'),
        violet: token('violet'),
        magenta: token('magenta'),
        night: token('night'),
        accent: {
          DEFAULT: token('accent'),      // relleno (botones, indicadores)
          fg: token('accent-fg'),        // texto sobre relleno accent
          text: token('accent-text'),    // accent usado como texto/enlace
        },
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        pixel: ['"Pixelify Sans Variable"', 'ui-monospace', 'monospace'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
}
