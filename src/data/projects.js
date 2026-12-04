// Para agregar un proyecto alcanza con sumar un objeto a este arreglo.
//
// Campos:
//   id, name, kind ('featured' | 'secondary'), type, status?, summary   → obligatorios
//   problem?, features?, featuresLabel?, role?, stack?, stackLabel?, repo?, demo?, demoNote?, image?  → opcionales
// Los campos opcionales solo se muestran si existen: no se completan con suposiciones.
// `image` espera una captura real (import desde src/assets/images/projects/).

export const projectStatuses = {
  "in-development": "En desarrollo",
  planned: "En planificación",
  completed: "Finalizado",
};

export const projects = [
  {
    id: "caesartalk",
    name: "CaesarTalk",
    kind: "featured",
    type: "Proyecto académico",
    status: "completed",
    summary: "Sistema web de mensajería con cifrado César para el envío seguro de mensajes.",
    stack: ["PHP", "Laravel", "MySQL", "JavaScript", "TailwindCSS"],
    repo: "https://github.com/MiguelParedes24/CaesarTalk",
    demo: "https://caesartalk-demo.onrender.com",
    demoNote: "El servidor gratuito puede tardar unos 40 segundos en responder la primera vez.",
  },
  {
    id: "busify",
    name: "Busify",
    kind: "featured",
    type: "Proyecto académico en equipo",
    status: "completed",
    summary:
      "Sistema de gestión de transporte escolar desarrollado por un equipo de 5 integrantes con metodología Agile.",
    problem: "Organizar y gestionar el transporte escolar.",
    role: "Desarrollador. Me encargué de las rutas del sistema, aporté en el diseño y mantuve una comunicación efectiva con el equipo.",
    stack: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript"],
  },
  {
    id: "resto-aurelion",
    name: "Resto Aurelion",
    kind: "featured",
    type: "Proyecto personal",
    status: "in-development",
    summary: "Sistema de gestión de restaurante con una interfaz web separada en vistas según el rol del usuario.",
    problem: "Organizar la operación de un restaurante en un solo sistema.",
    featuresLabel: "Alcance (en desarrollo)",
    features: ["Métricas de ventas", "Mesas", "Menús", "Pedidos", "Inventario", "Vistas según el rol del usuario"],
    role: "Proyecto personal.",
    stack: ["Angular", "TypeScript", "C# (.NET Core)", "SCSS", "SQL Server"],
  },
  {
    id: "stockwise",
    name: "Stockwise",
    kind: "secondary",
    type: "Proyecto personal",
    status: "in-development",
    summary: "Sistema de gestión comercial modular con punto de venta y gestión. El desarrollo y las pruebas todavía no están finalizados.",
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
    name: "SupportDesk AI",
    kind: "secondary",
    type: "Proyecto personal",
    status: "planned",
    summary: "Plataforma de soporte técnico asistido por inteligencia artificial. Está en definición del MVP y diseño de arquitectura.",
    problem: "Ayudar a una organización a brindar soporte técnico.",
    stackLabel: "Stack previsto",
    stack: ["TypeScript", "Next.js", "Node.js", "NestJS", "Agentes de IA"],
  },
];
