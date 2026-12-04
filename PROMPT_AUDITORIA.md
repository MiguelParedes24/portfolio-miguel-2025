# MiguelDev — Auditoría inicial del repositorio

## 1. Objetivo

Realizar una auditoría técnica, arquitectónica, visual y de contenido del
repositorio actual de MiguelDev.

**Repositorio:** https://github.com/MiguelParedes24/portfolio-miguel-2025

Actuá como:

- Desarrollador Frontend Senior.
- Diseñador UI/UX.
- Arquitecto de Software.
- Revisor de calidad de código.

Antes de comenzar, leé el archivo `CLAUDE.md` y utilizalo como fuente de
referencia para las decisiones del proyecto.

El objetivo de esta auditoría es comprender la implementación existente y
elaborar un plan de rediseño fundamentado.



## 2. Restricción principal: solo auditoría

**IMPORTANTE: NO MODIFIQUES NINGÚN ARCHIVO.**

Durante esta fase:

- No crear archivos.
- No modificar archivos.
- No eliminar archivos.
- No renombrar archivos.
- No instalar dependencias.
- No ejecutar comandos que alteren el proyecto.
- No realizar commits.
- No implementar funcionalidades.
- No comenzar el rediseño.

Podés inspeccionar el código y ejecutar únicamente comandos de lectura que no
modifiquen el repositorio.

Esta tarea consiste exclusivamente en analizar, evaluar y proponer mejoras.

La implementación deberá esperar mi aprobación explícita.



## 3. Inspección del repositorio

Revisá la estructura completa del proyecto.

Prestá especial atención a:

- `package.json`.
- Configuración de Vite.
- Configuración de Tailwind CSS.
- `index.html`.
- `src/App.jsx`.
- `src/main.jsx`.
- Componentes existentes.
- Archivos de datos.
- Estilos globales.
- Recursos de `public/`.
- Imágenes.
- CV.
- Dependencias.
- Scripts disponibles.
- Configuración de ESLint.

No asumas que la documentación describe correctamente el estado actual del
repositorio.

Verificá todo directamente en el código.



## 4. Auditoría técnica

Evaluá los siguientes aspectos.

### 4.1 Arquitectura

- Organización de carpetas.
- Separación de responsabilidades.
- Modularidad.
- Reutilización de componentes.
- Separación entre datos y presentación.
- Gestión del estado.
- Escalabilidad.
- Mantenibilidad.

Identificá posibles problemas de arquitectura y justificá por qué deberían
corregirse.

### 4.2 Calidad del código

Revisá:

- Componentes demasiado grandes.
- Código duplicado.
- Imports innecesarios.
- Convenciones inconsistentes.
- Lógica repetida.
- Propiedades innecesarias.
- Acoplamiento entre componentes.
- Código difícil de mantener.
- Posibles errores.

No propongas abstracciones innecesarias.

### 4.3 Dependencias

Analizá las dependencias actuales.

Determiná:

- Cuáles deben mantenerse.
- Cuáles podrían eliminarse.
- Cuáles podrían reemplazarse.
- Cuáles podrían incorporarse.

Justificá cada recomendación.

No agregues librerías únicamente porque sean populares.



## 5. Auditoría visual y UX

Evaluá el diseño actual del portfolio.

### Aspectos a revisar

- Identidad visual.
- Paleta de colores.
- Tipografía.
- Jerarquía visual.
- Espaciado.
- Distribución de elementos.
- Navegación.
- Diseño responsive.
- Consistencia entre componentes.
- Experiencia de usuario.
- Accesibilidad.
- Interacciones.

### Identidad visual objetivo

Utilizá las definiciones de `CLAUDE.md`.

Recordatorio:

**Marca:** MiguelDev.

**Estilo:** Hybrid Developer Portfolio.

**Paleta:**

- Graphite: `#17191C`.
- Dark Surface: `#282C31`.
- Warm White: `#F4F3EF`.
- Pure White: `#FFFFFF`.
- Electric Lime: `#A3E635`.
- Steel Gray: `#73777F`.

**Tipografía:**

- Space Grotesk.
- Inter.
- JetBrains Mono.

**Tema:** claro y oscuro.

**Hero:** Split Layout.

**Animaciones:** sutiles.

El resultado debe transmitir:

- Profesionalismo.
- Creatividad.
- Capacidad técnica.
- Confianza.

### Propuesta visual

Describí cómo debería diseñarse cada sección:

1. Navbar.
2. Hero.
3. Sobre mí.
4. Tecnologías.
5. Proyectos.
6. Formación y trayectoria.
7. Contacto.
8. Footer.

Explicá cómo adaptarías cada sección a dispositivos móviles.



## 6. Auditoría del contenido

Analizá la información profesional que actualmente se muestra en el portfolio.

Revisá:

- Nombre y presentación.
- Título profesional.
- Descripción personal.
- Tecnologías.
- Proyectos.
- Experiencia.
- Formación.
- Enlaces.
- CV.
- Información de contacto.

### Verificación de tecnologías

Identificá tecnologías que:

- Utilicé en proyectos anteriores.
- Estoy utilizando actualmente.
- Estoy aprendiendo.
- Figuran en el portfolio, pero requieren confirmación.

No confundas conocimientos académicos con experiencia laboral profesional.

No inventes niveles de dominio.

### Verificación de proyectos

Revisá especialmente:

- Resto Aurelion.
- CaesarTalk.
- Busify.

Además, considerá los proyectos futuros:

- SupportDesk AI.
- Stockwise.

Estos dos últimos pueden encontrarse en etapas de planificación o desarrollo.

No los presentes como productos terminados.

No inventes funcionalidades, métricas ni resultados.

### Stockwise

Stockwise será un proyecto independiente.

No debe conservar referencias a Alvear Soluciones ni utilizar información
privada del negocio original.

### Información faltante

Identificá qué información necesitás que confirme antes de actualizar el
contenido.

No reemplaces datos personales o profesionales basándote en suposiciones.



## 7. Propuesta de arquitectura

Después de inspeccionar la implementación actual, proponé una arquitectura
adecuada para MiguelDev.

Considerá una organización como:

```text
src/
├── assets/
│   ├── images/
│   └── icons/
│
├── components/
│   ├── common/
│   ├── layout/
│   └── projects/
│
├── sections/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   └── Contact.jsx
│
├── data/
│   ├── personalData.js
│   ├── skills.js
│   ├── projects.js
│   └── experience.js
│
├── hooks/
├── styles/
├── App.jsx
└── main.jsx
```

Esta estructura es orientativa.

No es obligatorio implementarla exactamente.

Priorizá la solución más adecuada para el código existente.

### Requisitos

- Componentes reutilizables.
- Datos centralizados.
- Arquitectura sencilla.
- Buena organización.
- Facilidad de mantenimiento.
- Facilidad para agregar proyectos.
- Separación entre presentación y lógica.

No propongas una reescritura completa si no existe una justificación sólida.



## 8. Plan de cambios archivo por archivo

Prepará una tabla con este formato:

| Archivo | Acción propuesta | Justificación |
|---|---|---|
| `src/App.jsx` | Mantener / Modificar / Reemplazar | Motivo |
| `src/components/...` | Mantener / Modificar / Reemplazar | Motivo |
| `src/data/...` | Mantener / Modificar / Reemplazar | Motivo |

Incluí todos los archivos que consideres relevantes.

También especificá:

- Archivos nuevos necesarios.
- Archivos que podrían eliminarse.
- Componentes reutilizables.
- Componentes que requieren refactorización.

**No realices todavía ninguno de estos cambios.**



## 9. Plan de implementación

Dividí el rediseño en etapas.

### Etapa 1 — Preparación y arquitectura

- Reorganización necesaria.
- Componentes reutilizables.
- Estructura de datos.
- Limpieza técnica justificada.

### Etapa 2 — Sistema de diseño

- Paleta.
- Tipografías.
- Variables de diseño.
- Temas claro y oscuro.
- Componentes base.

### Etapa 3 — Navbar y Hero

- Nueva navegación.
- Hero Split.
- Presentación profesional.
- Responsive.

### Etapa 4 — Secciones principales

- Sobre mí.
- Tecnologías.
- Formación.
- Contacto.

### Etapa 5 — Proyectos

- Proyectos destacados.
- Proyectos secundarios.
- Modelo de datos.
- Imágenes.
- Descripciones.
- Enlaces.

### Etapa 6 — Interacciones

- Animaciones sutiles.
- Hover.
- Transiciones.
- Navegación.
- Accesibilidad.

### Etapa 7 — Calidad

- SEO.
- Metadatos.
- Rendimiento.
- Accesibilidad.
- Responsive.
- Validación.

Para cada etapa indicá:

1. Objetivo.
2. Archivos involucrados.
3. Cambios propuestos.
4. Dependencias necesarias.
5. Riesgos.
6. Criterios de aceptación.

No implementes ninguna etapa todavía.



## 10. Riesgos y consideraciones

Identificá posibles problemas relacionados con:

- Cambios que rompan funcionalidades.
- Dependencias innecesarias.
- Incompatibilidades de versiones.
- Rendimiento.
- Accesibilidad.
- Responsive.
- Contenido desactualizado.
- Enlaces rotos.
- Credenciales expuestas.
- Refactorizaciones demasiado grandes.

Ordená los riesgos según su importancia.

Proponé estrategias para mitigarlos.



## 11. Formato del informe final

Entregá la auditoría con esta estructura:

### 1. Resumen ejecutivo

Estado general del repositorio y principales recomendaciones.

### 2. Arquitectura actual

Descripción de cómo está organizado el proyecto.

### 3. Fortalezas

Qué está bien implementado y conviene conservar.

### 4. Problemas técnicos

Problemas detectados, archivos afectados y justificaciones.

### 5. Evaluación visual y UX

Problemas y oportunidades de mejora del diseño actual.

### 6. Contenido profesional

Información desactualizada, incompleta o que requiere confirmación.

### 7. Propuesta visual

Dirección de diseño de MiguelDev y tratamiento de cada sección.

### 8. Arquitectura propuesta

Estructura de carpetas, componentes y datos.

### 9. Plan archivo por archivo

Tabla detallada de modificaciones previstas.

### 10. Dependencias

Recomendaciones de mantener, eliminar o incorporar librerías.

### 11. Roadmap de implementación

Etapas ordenadas según prioridad y dependencias.

### 12. Riesgos

Principales riesgos técnicos y estrategias de mitigación.

### 13. Decisiones pendientes

Aspectos que requieren mi confirmación.

### 14. Recomendación final

Orden de implementación recomendado y próximos pasos.



## 12. Criterios del análisis

Quiero una auditoría:

- Fundamentada en el código real.
- Técnicamente precisa.
- Práctica.
- Organizada.
- Sin recomendaciones genéricas.
- Sin complejidad innecesaria.
- Orientada a mejorar la calidad del portfolio.

Cuando identifiques un problema, explicá:

1. Dónde está.
2. Por qué es un problema.
3. Qué consecuencia tiene.
4. Cómo proponés resolverlo.

No inventes resultados de pruebas.

Si no ejecutaste una validación, indicalo.



## 13. Punto de aprobación obligatorio

Al finalizar:

1. Presentá el informe completo.
2. Resumí las decisiones más importantes.
3. Indicá qué aspectos necesitan mi aprobación.
4. Recomendá por qué etapa comenzar.

**DETENÉ EL TRABAJO DESPUÉS DE PRESENTAR EL INFORME.**

No modifiques archivos.

No instales dependencias.

No inicies la implementación.

Esperá mi autorización explícita.

La Fase A termina con la entrega del informe y su posterior revisión.