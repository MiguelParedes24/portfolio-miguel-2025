import caesartalkIcon from '../assets/images/projects/caesartalk-icon.webp';
import caesartalkCover from '../assets/images/projects/caesartalk-cover.webp';
import busifyIcon from '../assets/images/projects/busify-icon.webp';
import busifyCover from '../assets/images/projects/busify-cover.webp';
import restoAurelionIcon from '../assets/images/projects/resto-aurelion-icon.webp';
import aliceIcon from '../assets/images/projects/alice-icon.webp';
import aliceCover from '../assets/images/projects/alice-cover.webp';
import restoAurelionCover from '../assets/images/projects/resto-aurelion-cover.webp';
import stockwiseIcon from '../assets/images/projects/stockwise-icon.webp';
import stockwiseCover from '../assets/images/projects/stockwise-cover.webp';
import supportdeskIcon from '../assets/images/projects/supportdesk-ai-icon.webp';
import supportdeskCover from '../assets/images/projects/supportdesk-ai-cover.webp';

// Para agregar un proyecto alcanza con sumar un objeto a este arreglo.
//
// Campos:
//   id, name, kind ('featured' | 'secondary'), type, status?, summary   → obligatorios
//   problem?, features?, featuresLabel?, role?, stack?, stackLabel?, repo?, demo?, demoNote?, demoAccess?, learned?, icon?, cover?, screenshots?  → opcionales
// Los campos opcionales solo se muestran si existen: no se completan con suposiciones.
// `icon` y `cover` son ilustraciones del Tablero de Misiones (no capturas).
// `screenshots` es una lista de capturas reales: [{ src, alt }] (import desde src/assets/images/projects/).
// Sin capturas, la galería no se muestra. `demoAccess` ({ label, user, pass }) es solo para cuentas de demostración.

export const projectStatuses = {
  "in-development": "En desarrollo",
  planned: "En planificación",
  completed: "Finalizado",
};

export const projects = [
  {
    id: "caesartalk",
    icon: caesartalkIcon,
    cover: caesartalkCover,
    name: "CaesarTalk",
    kind: "featured",
    type: "Proyecto académico",
    status: "completed",
    summary: "Aplicación web de mensajería entre usuarios en la que los mensajes se envían cifrados con el método César.",
    features: [
      "Creación de usuarios",
      "Listado de usuarios",
      "Envío de mensajes cifrados",
      "Bandeja de entrada",
      "Marcado de mensajes como leídos",
    ],
    stack: ["PHP", "Laravel", "MySQL", "JavaScript", "TailwindCSS"],
    repo: "https://github.com/MiguelParedes24/CaesarTalk",
    demo: "https://caesartalk-demo.onrender.com",
    demoNote: "El servidor gratuito puede tardar unos 40 segundos en responder la primera vez.",
    demoAccess: { label: "Usuario de prueba", user: "usuario_demo", pass: "Demo1234" },
    learned: "A desenvolverme con Laravel, ya que lo desarrollé de forma individual.",
  },
  {
    id: "busify",
    icon: busifyIcon,
    cover: busifyCover,
    name: "Busify",
    kind: "featured",
    type: "Proyecto académico en equipo",
    status: "completed",
    summary:
      "Sistema de gestión de transporte escolar desarrollado por un equipo de 5 integrantes con metodología Agile.",
    problem: "Organizar y gestionar el transporte escolar.",
    role: "Desarrollador. Trabajé en el enrutado del sistema, aporté en el diseño y mantuve una comunicación efectiva con el equipo.",
    learned:
      "Trabajo en equipo y desarrollo de un sistema de gestión de punta a punta: análisis y diseño, documentación, desarrollo y presentación.",
    stack: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript"],
  },
  {
    id: "resto-aurelion",
    icon: restoAurelionIcon,
    cover: restoAurelionCover,
    name: "Resto Aurelion",
    kind: "featured",
    type: "Proyecto personal",
    status: "in-development",
    summary: "Sistema de gestión de restaurante con una interfaz web separada en vistas según el rol del usuario.",
    problem: "Organizar la operación de un restaurante en un solo sistema.",
    featuresLabel: "Alcance (en desarrollo)",
    features: ["Métricas de ventas", "Mesas", "Menús", "Pedidos", "Inventario", "Vistas según el rol del usuario"],
    role: "Proyecto personal.",
    learned:
      "A manejarme en el entorno de Visual Studio para trabajar con .NET, aprendiendo la herramienta a medida que avanzaba. El proyecto retoma una idea que tuve en la universidad.",
    stack: ["Angular", "TypeScript", "C# (.NET Core)", "SCSS", "SQL Server"],
  },
  {
    id: "alice",
    icon: aliceIcon,
    cover: aliceCover,
    name: "Alice",
    kind: "secondary",
    type: "Proyecto personal",
    status: "in-development",
    summary: "Agente de IA pensado como asistente virtual para ayudarme en mi computadora. Todavía está en desarrollo.",
  },
  {
    id: "stockwise",
    icon: stockwiseIcon,
    cover: stockwiseCover,
    name: "Stockwise",
    kind: "secondary",
    type: "Proyecto personal",
    status: "planned",
    summary: "Sistema de gestión comercial modular con punto de venta. Está en etapa de planificación: el desarrollo todavía no comenzó.",
    problem: "Ayudar a un comercio a organizar productos, stock y ventas.",
    featuresLabel: "Alcance previsto",
    features: [
      "Productos y categorías",
      "Control de inventario",
      "Movimientos de stock",
      "Múltiples sucursales",
      "Puntos de venta",
      "Precios diferenciados",
      "Usuarios y permisos",
      "Registro de ventas",
      "Reportes y estadísticas",
      "Modo online/offline y sincronización",
    ],
    stackLabel: "Stack previsto",
    stack: ["TypeScript", "Next.js", "Node.js", "NestJS"],
  },
  {
    id: "supportdesk-ai",
    icon: supportdeskIcon,
    cover: supportdeskCover,
    name: "SupportDesk AI",
    kind: "secondary",
    type: "Proyecto personal",
    status: "planned",
    summary: "Plataforma de soporte técnico asistido por inteligencia artificial. Está en definición del MVP y diseño de arquitectura.",
    problem: "Ayudar a una organización a brindar soporte técnico, clasificando las consultas y sugiriendo respuestas.",
    featuresLabel: "Alcance previsto",
    features: ["Clasificación de tickets", "Sugerencia de respuestas"],
    stackLabel: "Stack previsto",
    stack: ["TypeScript", "Next.js", "Node.js", "NestJS", "Agentes de IA"],
  },
];
