# MiguelDev — Portfolio

Portfolio profesional de **Miguel Alejandro Paredes**, Analista Programador Universitario
orientado al desarrollo web Full Stack.

Sitio publicado: https://portfolio-miguel-2025.vercel.app

## Stack

- React 19 + Vite (SWC)
- Tailwind CSS 3
- Lucide React (íconos)
- Tipografías autoalojadas con Fontsource: Space Grotesk, Inter y JetBrains Mono

Sin backend, base de datos ni CMS: es una página estática de una sola vista.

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
├── assets/images/profile/   foto de perfil
├── components/
│   ├── common/              Button, Tag, Section, SectionHeading, Reveal
│   ├── layout/              Navbar, Footer, ThemeToggle
│   └── projects/            tarjetas y enlaces de proyectos
├── sections/                Hero, About, Skills, Projects, Experience, Contact
├── data/                    contenido: personalData, about, skills, projects, experience, navigation
├── hooks/                   useTheme, useActiveSection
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

Paleta: Graphite `#17191C`, Dark Surface `#282C31`, Warm White `#F4F3EF`, Pure White `#FFFFFF`,
Electric Lime `#A3E635` y Steel Gray `#73777F`. El lime y el Steel Gray no alcanzan contraste
AA como texto, por eso existen los tokens derivados `accent-text` y `muted`.

## Accesibilidad y movimiento

HTML semántico, enlace para saltar al contenido, navegación por teclado con foco visible y
sección activa marcada con `aria-current`. Las animaciones son sutiles y se desactivan con
`prefers-reduced-motion: reduce`.

## Despliegue

El proyecto se despliega en Vercel desde GitHub. No requiere variables de entorno.
Las URLs absolutas de `canonical` y Open Graph están en `index.html`: si cambia el dominio,
hay que actualizarlas.
