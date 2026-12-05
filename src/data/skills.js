// Estado de cada tecnología (sin niveles de dominio):
// used      → usada en proyectos
// wip       → usada en un proyecto que sigue en desarrollo (Resto Aurelion)
// learning  → en aprendizaje actual (curso de Appwise Innovations)
// knowledge → conocimiento académico o teórico, sin proyecto propio
export const skillStatuses = [
  { id: "used", label: "Usadas en proyectos" },
  { id: "wip", label: "En un proyecto en desarrollo" },
  { id: "learning", label: "Aprendiendo" },
  { id: "knowledge", label: "Conocimiento" },
];

export const skills = [
  {
    id: "frontend",
    category: "Frontend",
    items: [
      { name: "React", status: "used" },
      { name: "JavaScript", status: "used" },
      { name: "HTML5", status: "used" },
      { name: "CSS3", status: "used" },
      { name: "TailwindCSS", status: "used" },
      { name: "Bootstrap", status: "used" },
      { name: "Angular", status: "wip" },
      { name: "SCSS", status: "wip" },
      { name: "TypeScript", status: "learning" },
      { name: "Next.js", status: "learning" },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    items: [
      { name: "PHP", status: "used" },
      { name: "Laravel", status: "used" },
      { name: "C# (.NET Core)", status: "wip" },
      { name: "Node.js", status: "learning" },
      { name: "NestJS", status: "learning" },
      { name: "Java", status: "knowledge" },
      { name: "Python", status: "knowledge", note: "Nivel básico, del curso de Fundamentos de Inteligencia Artificial." },
    ],
  },
  {
    id: "databases",
    category: "Bases de datos",
    items: [
      { name: "MySQL", status: "used" },
      { name: "SQL Server", status: "wip" },
    ],
  },
  {
    id: "tools",
    category: "Herramientas y metodologías",
    items: [
      { name: "Git", status: "used" },
      { name: "GitHub", status: "used" },
      { name: "JSON", status: "used" },
      { name: "MVC", status: "used" },
      { name: "Agile", status: "used" },
      { name: "Agentes de IA", status: "learning" },
      { name: "API REST", status: "knowledge" },
      { name: "Scrum", status: "knowledge" },
    ],
  },
];
