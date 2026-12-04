# MiguelDev — Instrucciones del proyecto

## 1. Descripción general

**MiguelDev** es el portfolio profesional de Miguel Alejandro Paredes, Analista
Programador Universitario, orientado al desarrollo de software y aplicaciones
web Full Stack.

El propósito del proyecto es presentar mi perfil profesional, demostrar mis
capacidades técnicas mediante proyectos y facilitar mi búsqueda de oportunidades
laborales en el sector IT, principalmente en posiciones Trainee y Junior.

El portfolio debe transmitir:

- Profesionalismo.
- Creatividad.
- Capacidad técnica.
- Pensamiento lógico y resolución de problemas.
- Capacidad de aprendizaje y adaptación.
- Confianza y responsabilidad.
- Atención a la calidad del código y la experiencia del usuario.

### Objetivo principal

El portfolio debe permitir que un reclutador, desarrollador o responsable
técnico comprenda rápidamente:

1. Quién soy y cuál es mi perfil profesional.
2. Qué tecnologías conozco y utilizo.
3. Qué proyectos desarrollé o estoy desarrollando.
4. Qué problemas puedo resolver mediante software.
5. Por qué sería un candidato interesante para una oportunidad laboral.
6. Cómo contactarme.

**Regla fundamental:** nunca inventar experiencia profesional, conocimientos,
funcionalidades, resultados, certificaciones o logros.

La credibilidad debe construirse mediante información auténtica, proyectos
verificables y una presentación profesional.



## 2. Stack tecnológico

El repositorio utiliza actualmente:

- React 19.
- Vite.
- JavaScript.
- Tailwind CSS.
- Lucide React.
- ESLint.

### Tecnologías de mi formación actual

Mi orientación tecnológica actual incluye:

**Frontend:**
- React.
- Next.js.
- JavaScript.
- TypeScript.

**Backend:**
- Node.js.
- NestJS.
- APIs REST.

**Bases de datos:**
- MongoDB.
- PostgreSQL.
- MySQL.

**Otras áreas de interés:**
- Inteligencia artificial.
- Integración de LLMs.
- Agentes de IA.
- Desarrollo de aplicaciones Full Stack.

Estas tecnologías representan mi orientación actual y mis áreas de aprendizaje.

No deben presentarse automáticamente como tecnologías dominadas ni como
experiencia profesional comprobada.

### Restricciones técnicas

Durante el rediseño:

1. Mantener React + Vite.
2. No migrar a Next.js sin una justificación técnica concreta.
3. No incorporar un backend innecesario.
4. No incorporar bases de datos ni CMS.
5. Evitar dependencias que no aporten valor.
6. Priorizar componentes reutilizables.
7. Separar datos, lógica y presentación.
8. Mantener una arquitectura sencilla y escalable.
9. Conservar las funcionalidades existentes durante las refactorizaciones.
10. No reescribir el proyecto desde cero si el código actual puede reutilizarse.

Se puede evaluar una migración gradual a TypeScript en el futuro, pero no es un
requisito para el rediseño inicial.



## 3. Identidad visual

### Marca

**Nombre:** MiguelDev

**Concepto:** Modern Developer Identity — Hybrid Developer Portfolio.

La identidad visual debe combinar:

- Minimalismo profesional.
- Estética tecnológica.
- Creatividad moderada.
- Claridad visual.
- Diseño contemporáneo.
- Atención al detalle.

El portfolio debe destacarse sin parecer una plantilla genérica ni una
demostración excesiva de efectos visuales.

### Paleta de colores

| Nombre | Código | Aplicación |
|---|---|---|
| Graphite | `#17191C` | Fondo principal oscuro |
| Dark Surface | `#282C31` | Superficies oscuras |
| Warm White | `#F4F3EF` | Fondo principal claro |
| Pure White | `#FFFFFF` | Superficies claras |
| Electric Lime | `#A3E635` | Color de acento |
| Steel Gray | `#73777F` | Elementos secundarios |

El color Electric Lime será el elemento distintivo de MiguelDev.

Utilizarlo principalmente en:

- Botones principales.
- Enlaces destacados.
- Indicadores.
- Elementos interactivos.
- Pequeños detalles visuales.
- Estados seleccionados.

Evitar utilizar el verde lima en superficies demasiado grandes.

Los colores secundarios y de texto deben ajustarse cuando sea necesario para
cumplir los requisitos de contraste y accesibilidad.

### Tipografía

Utilizar:

- **Space Grotesk:** títulos y encabezados.
- **Inter:** párrafos y contenido general.
- **JetBrains Mono:** etiquetas técnicas y detalles de interfaz.

Establecer una jerarquía tipográfica consistente.

### Temas

El portfolio debe contar con:

- Modo claro.
- Modo oscuro.
- Selector manual de tema.
- Persistencia de la preferencia del usuario.

Ambos temas deben tener una identidad visual cuidada.

No limitarse a invertir automáticamente los colores.

Se recomienda considerar la preferencia del sistema cuando el usuario todavía no
haya seleccionado un tema.



## 4. Principios de diseño UI/UX

Aplicar los siguientes principios:

1. Jerarquía visual clara.
2. Espaciado consistente.
3. Diseño responsive.
4. Componentes visualmente coherentes.
5. Navegación sencilla.
6. Legibilidad.
7. Accesibilidad.
8. Buen rendimiento.
9. Interacciones intuitivas.
10. Consistencia entre secciones.

### Elementos visuales deseados

- Títulos grandes.
- Composiciones asimétricas moderadas.
- Espaciado generoso.
- Bordes discretos.
- Sombras suaves.
- Separadores geométricos.
- Etiquetas técnicas.
- Capturas de proyectos.
- Botones claramente identificables.
- Superficies diferenciadas.

### Evitar

- Gradientes violetas genéricos.
- Animaciones excesivas.
- Efectos de partículas innecesarios.
- Demasiadas tarjetas idénticas.
- Diseños visualmente saturados.
- Barras de progreso arbitrarias para medir habilidades.
- Decoraciones que dificulten la lectura.
- Dependencias incorporadas únicamente por motivos estéticos.



## 5. Estructura del portfolio

El sitio tendrá una estructura Single Page Application con navegación vertical.

Las secciones principales serán:

1. Navbar.
2. Hero.
3. Sobre mí.
4. Tecnologías.
5. Proyectos.
6. Formación y trayectoria.
7. Contacto.
8. Footer.

### 5.1 Navbar

Debe incluir:

- Marca MiguelDev.
- Inicio.
- Sobre mí.
- Tecnologías.
- Proyectos.
- Contacto.
- Selector de tema.
- Menú responsive.

La navegación debe ser clara, accesible y funcional tanto en dispositivos
móviles como en computadoras.

### 5.2 Hero

**Diseño seleccionado: Split Layout.**

Distribución:

- Izquierda: presentación profesional.
- Derecha: fotografía o composición visual alternativa.

Contenido principal:

- Nombre: Miguel Alejandro Paredes.
- Formación: Analista Programador Universitario.
- Perfil: Desarrollador Web.
- Descripción breve de mis capacidades y orientación profesional.
- Botón principal: Ver proyectos.
- Botón secundario: Descargar CV.
- Enlaces a GitHub y LinkedIn.

El Hero debe permitir utilizar una fotografía personal, pero también debe
funcionar correctamente sin ella.

En caso de no utilizar fotografía, proponer una composición visual tecnológica,
profesional y coherente con la marca.

No utilizar ilustraciones genéricas que resten credibilidad.

### 5.3 Sobre mí

Presentar de forma concisa:

- Mi formación universitaria.
- Mi orientación hacia el desarrollo Full Stack.
- Mis intereses técnicos.
- Mi enfoque para resolver problemas.
- Mi interés por seguir aprendiendo.

Evitar frases genéricas como:

"Soy un apasionado de la tecnología".

Priorizar explicaciones concretas y auténticas.

### 5.4 Tecnologías

Organizar las tecnologías en categorías:

- Frontend.
- Backend.
- Bases de datos.
- Herramientas y metodologías.

Distinguir entre:

- Tecnologías utilizadas en proyectos.
- Tecnologías que actualmente estoy aprendiendo.

No asignar porcentajes arbitrarios de dominio.

No presentar todas las tecnologías con el mismo nivel de experiencia si eso no
refleja la realidad.

### 5.5 Proyectos

Esta será una de las secciones centrales del portfolio.

Implementar dos tipos de presentación:

#### Proyectos destacados

Tarjetas grandes con:

- Nombre.
- Imagen o captura.
- Descripción.
- Problema que busca resolver.
- Funcionalidades principales.
- Tecnologías utilizadas.
- Mi participación.
- Estado del proyecto.
- Repositorio, cuando exista.
- Demo, cuando exista.

#### Proyectos secundarios

Tarjetas compactas para:

- Proyectos pequeños.
- Ejercicios.
- Colaboraciones.
- Experimentos técnicos.

La información debe provenir de archivos de datos centralizados y no estar
escrita directamente dentro de los componentes visuales.

### 5.6 Formación y trayectoria

Incluir:

- Formación académica.
- Experiencia laboral relevante.
- Experiencias colaborativas.
- Proyectos significativos.

Distinguir claramente entre:

- Experiencia laboral.
- Proyectos personales.
- Proyectos académicos.
- Trabajos colaborativos.

No presentar proyectos académicos como empleo profesional.

### 5.7 Contacto

Incluir:

- Correo electrónico.
- GitHub.
- LinkedIn.
- Acceso al CV.

El contacto debe ser sencillo, directo y accesible.

No es necesario crear un backend de formularios si los enlaces de contacto
existentes resultan suficientes.



## 6. Catálogo de proyectos

Los siguientes proyectos forman parte de mi experiencia, trabajo actual o
planificación.

**Importante:** verificar el estado real de cada proyecto antes de publicar
funcionalidades o resultados.

### 6.1 Resto Aurelion

Sistema de gestión para restaurante.

Tecnologías registradas en el portfolio actual:

- Angular.
- TypeScript.
- C#.
- .NET Core.
- SQL Server.
- SCSS.

Revisar la descripción y las funcionalidades existentes antes de modificar su
presentación.

### 6.2 CaesarTalk

Aplicación de mensajería con cifrado César.

Tecnologías utilizadas:

- PHP.
- Laravel.
- MySQL.
- JavaScript.
- Tailwind CSS.

El portfolio actual contiene enlaces al repositorio y a una demostración.

Revisar las credenciales de demostración existentes.

No publicar contraseñas reales, reutilizadas, tokens ni información sensible.

### 6.3 Busify

Sistema de gestión de transporte escolar.

Proyecto colaborativo.

Mi participación estuvo relacionada con:

- Funcionalidades administrativas.
- Visualización de información.

Tecnologías registradas:

- PHP.
- Laravel.
- MySQL.
- Bootstrap.
- JavaScript.

Describir mi contribución de manera precisa.

No atribuirme el desarrollo completo del proyecto.

### 6.4 SupportDesk AI

Proyecto de portfolio orientado al soporte técnico asistido por inteligencia
artificial.

Se encuentra en etapa de definición del MVP y diseño de arquitectura.

No presentarlo como un producto terminado.

Las funcionalidades deben verificarse antes de publicarlas como implementadas.

### 6.5 Stockwise

**Nombre definitivo del proyecto: Stockwise.**

Sistema de gestión comercial modular.

Es un proyecto independiente de portfolio y no debe hacer referencia a la marca
del negocio que inspiró inicialmente sus requerimientos.

#### Funcionalidades previstas

- Gestión de productos.
- Categorías.
- Control de inventario.
- Movimientos de stock.
- Múltiples sucursales.
- Diferentes puntos de venta.
- Precios diferenciados.
- Usuarios y permisos.
- Registro de ventas.
- Reportes y estadísticas.
- Funcionamiento online/offline.
- Sincronización de datos.

Estas funcionalidades corresponden al alcance previsto del proyecto.

No afirmar que están implementadas hasta que su desarrollo pueda verificarse.

#### Identidad del producto

Stockwise debe presentarse como un sistema de gestión comercial independiente.

No incorporar referencias, logotipos, datos privados ni información comercial
del negocio original.



## 7. Arquitectura del frontend

Priorizar la separación de responsabilidades.

Se puede evaluar una estructura similar a:

```text
src/
├── assets/
│   ├── images/
│   │   ├── profile/
│   │   └── projects/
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

Esta estructura es una propuesta orientativa.

Antes de implementarla, inspeccionar el repositorio y evaluar qué organización
resulta más adecuada.

No crear archivos o abstracciones que no sean necesarios.

### Criterios de calidad del código

- Componentes con responsabilidades claras.
- Nombres descriptivos.
- Datos separados de la presentación.
- Lógica reutilizable.
- Evitar duplicación.
- Mantener convenciones consistentes.
- Eliminar imports y código sin uso.
- Evitar complejidad innecesaria.
- Facilitar mantenimiento y extensión.

Agregar un nuevo proyecto debería requerir principalmente actualizar los datos
correspondientes.

No debería ser necesario reconstruir toda la sección de proyectos.



## 8. Animaciones e interacciones

**Nivel seleccionado: sutil.**

Implementar animaciones únicamente cuando mejoren la experiencia del usuario.

Se permiten:

- Transiciones suaves en botones.
- Hover discreto en tarjetas.
- Aparición gradual de secciones.
- Transiciones entre temas.
- Navegación suave.

Evitar:

- Animaciones constantes.
- Efectos exagerados.
- Transiciones demasiado largas.
- Elementos decorativos que reduzcan el rendimiento.

Respetar la preferencia:

`prefers-reduced-motion`

Priorizar CSS nativo.

Considerar Motion únicamente cuando exista una necesidad técnica real.



## 9. Accesibilidad, SEO y rendimiento

El portfolio debe contemplar:

### Accesibilidad

- HTML semántico.
- Navegación con teclado.
- Estados de foco visibles.
- Contraste adecuado.
- Textos alternativos.
- Jerarquía correcta de encabezados.
- Controles accesibles.
- Respeto por las preferencias de movimiento.

### SEO

- Idioma español: `lang="es"`.
- Título descriptivo.
- Meta description.
- Metadatos Open Graph.
- Favicon.
- URLs y enlaces correctos.

### Rendimiento

- Optimización de imágenes.
- Evitar dependencias pesadas.
- Reducir JavaScript innecesario.
- Evitar animaciones costosas.
- Mantener una experiencia fluida en dispositivos móviles.

No agregar mejoras que comprometan innecesariamente la complejidad del proyecto.



## 10. Integridad del contenido y seguridad

Nunca inventar:

- Experiencia laboral.
- Dominio de tecnologías.
- Certificaciones.
- Resultados.
- Métricas.
- Funcionalidades desarrolladas.
- Participaciones en proyectos.
- Logros académicos o profesionales.

Si falta información, identificarla y solicitar confirmación antes de
publicarla.

### Seguridad

Nunca incorporar al repositorio:

- API keys.
- Tokens.
- Contraseñas reales.
- Credenciales reutilizadas.
- Variables de entorno sensibles.
- Información privada de terceros.

Revisar especialmente las credenciales de demostración.

Si se identifican secretos expuestos, informar el problema y recomendar su
revocación o rotación cuando corresponda.

No realizar cambios sobre credenciales o servicios externos sin autorización.



## 11. Flujo de trabajo obligatorio

Para cambios significativos, seguir este proceso:

### Fase 1 — Análisis

1. Inspeccionar el código existente.
2. Comprender la arquitectura actual.
3. Identificar problemas y oportunidades.
4. Revisar funcionalidades existentes.
5. Proponer una solución.
6. Presentar el plan antes de modificar archivos.

### Fase 2 — Implementación

Después de recibir aprobación explícita:

1. Implementar los cambios por etapas.
2. Reutilizar componentes cuando sea conveniente.
3. Evitar modificaciones innecesarias.
4. Mantener funcionalidades existentes.
5. Ejecutar validaciones.
6. Documentar los cambios importantes.

### Fase 3 — Validación

Cuando corresponda:

- Ejecutar ESLint.
- Ejecutar build de producción.
- Revisar errores.
- Verificar navegación.
- Verificar responsive.
- Verificar ambos temas.
- Revisar accesibilidad.
- Comprobar enlaces y recursos.

No afirmar que una validación fue exitosa si no se ejecutó realmente.

### Restricción de aprobación

No realizar refactorizaciones grandes ni implementar un rediseño completo sin
aprobación previa.

Si la tarea está definida como auditoría, trabajar exclusivamente en modo de
lectura.

No crear, modificar, eliminar ni renombrar archivos durante una auditoría de
solo lectura.



## 12. Comunicación y documentación

La comunicación con el propietario del repositorio debe realizarse en español.

Utilizar términos técnicos en inglés cuando sean habituales en el desarrollo de
software.

Al informar cambios, incluir:

1. Qué se modificó.
2. Qué archivos fueron afectados.
3. Por qué se realizó el cambio.
4. Qué validaciones se ejecutaron.
5. Qué problemas permanecen pendientes.

Priorizar explicaciones claras y decisiones justificadas.

Evitar respuestas excesivamente genéricas o recomendaciones que no estén
respaldadas por el código inspeccionado.



## 13. Criterios de aceptación del rediseño

El rediseño se considerará completo cuando:

- MiguelDev tenga una identidad visual consistente.
- Funcionen los temas claro y oscuro.
- El Hero utilice una composición Split.
- El sitio sea responsive.
- Los proyectos se administren mediante datos centralizados.
- El contenido represente conocimientos y proyectos reales.
- La navegación sea accesible.
- Las animaciones sean sutiles.
- El SEO básico esté configurado.
- El proyecto compile correctamente.
- Los enlaces y recursos funcionen.
- Se pueda incorporar un nuevo proyecto fácilmente.
- Un reclutador pueda comprender rápidamente mi perfil.



## 14. Principio final

El objetivo no es construir únicamente un portfolio visualmente atractivo.

El objetivo es construir una presentación profesional, confiable y técnicamente
sólida que demuestre mi capacidad para desarrollar software.

Cada decisión de diseño, arquitectura o contenido debe contribuir a ese
propósito.

**MiguelDev debe destacar por la calidad de sus proyectos, la claridad de su
presentación y el cuidado de su implementación.**