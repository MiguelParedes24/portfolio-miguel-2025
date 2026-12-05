# MiguelDev — Portfolio

Portfolio profesional de **Miguel Alejandro Paredes**, Analista Programador Universitario
orientado al desarrollo web Full Stack.

Sitio publicado: https://portfolio-miguel-2025.vercel.app

## Stack

- React 19 + Vite (SWC)
- Tailwind CSS 3
- Lucide React (íconos)
- Tipografías autoalojadas con Fontsource: Space Grotesk, Inter y Pixelify Sans (solo como acento)

Sin backend, base de datos ni CMS: es una página estática de una sola vista.

## Concepto: Cyber Pixel

Portfolio gamificado con un personaje guía pixel-art. La referencia de diseño es
`PROMPT_DISEÑO_MIGUELDEV.md` y los assets de `design/references/`.

- **Hero:** escena pixel con globo de diálogo y parallax sutil con el mouse.
- **Personaje guía:** baja por un carril vertical al ritmo del scroll; los rombos saltan a cada
  sección y comenta con viñetas cortas (`src/hooks/guideSay.js`).
- **Sobre mí:** pestañas accesibles (Formación, Proyectos, Aprendiendo, Antes de programar).
- **Inventario (Tecnologías):** casilleros por estado, sin niveles de dominio. Al tocar uno se ve
  en qué proyectos aparece, calculado desde `src/data/projects.js`.
- **Tablero de misiones (Proyectos):** carrusel con scroll-snap, tarjeta central grande y teclado.

## Scripts

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # build de producción en dist/
npm run preview   # sirve el build localmente
npm run lint      # ESLint
```

## Estructura

```text
src/
├── assets/images/           hero, guide (spritesheets), profile, projects
├── components/
│   ├── common/              Button, Tag, Section, SectionHeading, Reveal
│   ├── layout/              Navbar, Footer, ThemeToggle, GuideWalker
│   └── projects/            tarjetas y enlaces de proyectos
├── sections/                Hero, About, Skills, Projects, Experience, Contact
├── data/                    contenido: personalData, about, skills, projects, experience, navigation
├── hooks/                   useTheme, useActiveSection, guideSay
├── App.jsx
├── main.jsx
└── index.css                tokens de diseño (variables CSS) y estilos base
public/
├── cv/                      CV en PDF
├── favicon.svg
└── og-image.jpg             imagen para vista previa al compartir el enlace
```

El contenido vive en `src/data/`. Los componentes solo lo presentan.

## Agregar un proyecto

Sumar un objeto a `src/data/projects.js`. Campos obligatorios: `id`, `name`, `kind`
(`featured` o `secondary`), `type` y `summary`. Los demás (`status`, `problem`, `features`,
`role`, `stack`, `repo`, `demo`, `image`, etc.) son opcionales y solo se muestran si existen.

Para sumar una captura real: guardarla en `src/assets/images/projects/`, importarla y
asignarla a `image`.

## Temas

Modo claro y oscuro con selector manual. La preferencia se guarda en `localStorage`
(`theme`); si el usuario nunca eligió, se usa la del sistema. Los colores son variables CSS
definidas en `src/index.css` y expuestas como tokens en `tailwind.config.js`.

Paleta: Night `#0B1020`, Night Surface `#121A33`, Dawn `#F4F0FF`, Neon Cyan `#22E5F0`,
Violet `#8B5CF6` y Amber `#F5B84B`. El cian y el ámbar no alcanzan contraste AA como texto sobre
claro, por eso existen los tokens derivados `accent-text` y `muted`.

## Accesibilidad y movimiento

HTML semántico, enlace para saltar al contenido, navegación por teclado con foco visible y
sección activa marcada con `aria-current`. Las animaciones son sutiles y se reducen con
`prefers-reduced-motion: reduce` (el personaje queda quieto y el carrusel sin escala).

## Despliegue

El proyecto se despliega en Vercel desde GitHub. No requiere variables de entorno.
Las URLs absolutas de `canonical` y Open Graph están en `index.html`: si cambia el dominio,
hay que actualizarlas.
