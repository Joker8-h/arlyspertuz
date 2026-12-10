export interface TimelineRepo {
  name: string;
  url?: string;
  private?: boolean;
}

export interface TimelineEntry {
  id: string;
  kind: 'trabajo' | 'formacion' | 'proyectos';
  period: string;
  title: string;
  organization: string;
  role: string;
  status: 'Finalizado' | 'En curso' | 'Continuo';
  summary: string;
  functions?: string[];
  achievements?: string[];
  skills: string[];
  repos: TimelineRepo[];
}

export interface EngineeringAchievement {
  id: string;
  title: string;
  description: string;
  score: number;
  category: string;
  unlockedByDefault?: boolean;
}

export const CAREER_TIMELINE: TimelineEntry[] = [
  {
    id: 'bachiller',
    kind: 'formacion',
    period: '2023',
    title: 'Bachiller Académico',
    organization: 'I. E. Niño Jesús de Praga · Popayán',
    role: 'Educación Media',
    status: 'Finalizado',
    summary:
      'Formación media finalizada en Popayán, Cauca, complementada con curso especial de diseño y desarrollo de sistemas de información en el SENA.',
    achievements: ['Graduado en 2023 en Popayán.', 'Curso especial SENA en diseño de sistemas de información.'],
    skills: ['Fundamentos de lógica', 'Bases de programación', 'Web inicial'],
    repos: [{ name: 'PROYECTOACCESO', url: 'https://github.com/Joker8-h/PROYECTOACCESO' }],
  },
  {
    id: 'sena',
    kind: 'formacion',
    period: '2024 — 2026',
    title: 'Tecnólogo en Análisis y Desarrollo de Software',
    organization: 'SENA Regional Cauca · Popayán',
    role: 'Formación Tecnológica (título pendiente)',
    status: 'Finalizado',
    summary:
      'Formación tecnológica finalizada en 2026 enfocada en análisis de requerimientos, desarrollo frontend con React, APIs REST en Node.js/Express, Prisma ORM, MySQL y pruebas automatizadas.',
    achievements: [
      'Formación lectiva y etapa productiva finalizadas en 2026.',
      'Construcción de múltiples repositorios prácticos de CRUD, JWT, Prisma y pruebas E2E.',
    ],
    skills: ['React', 'JavaScript', 'Node.js', 'Express', 'Prisma', 'MySQL', 'Git', 'Cypress'],
    repos: [
      { name: 'MOVIFLEX', url: 'https://github.com/Joker8-h/MOVIFLEX' },
      { name: 'tokens_jwt', url: 'https://github.com/Joker8-h/tokens_jwt' },
      { name: 'prisma-campeonato', url: 'https://github.com/Joker8-h/prisma-campeonato' },
      { name: 'EXAMEN-REACT-ROUTER-DOM', url: 'https://github.com/Joker8-h/EXAMEN-REACT-ROUTER-DOM' },
      { name: 'cypress', url: 'https://github.com/Joker8-h/cypress' },
    ],
  },
  {
    id: 'fantasias',
    kind: 'trabajo',
    period: '13 may 2026 — 11 nov 2026 (6 meses)',
    title: 'Desarrollador Full Stack',
    organization: 'Fantasías (Campo Vallejo Eliana) y empresa asociada Trend',
    role: 'Contrato de aprendizaje · Etapa productiva SENA',
    status: 'Finalizado',
    summary:
      'Experiencia práctica de 6 meses desarrollando aplicaciones web empresariales para Fantasías y su empresa asociada Trend bajo supervisión técnica.',
    functions: [
      'Analicé requerimientos y desarrollé aplicaciones web para Fantasías y su empresa asociada Trend.',
      'Construí interfaces web, integré APIs REST y trabajé con bases de datos en proyectos empresariales.',
    ],
    achievements: [
      'Finalicé la etapa productiva del SENA.',
      'Contribuí a proyectos de software para hoteles y restaurantes.',
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'MySQL'],
    repos: [
      { name: 'TREND (Repo privado)', private: true },
      { name: 'Fantasías web (Repo privado)', private: true },
      { name: 'Hotel Aramí (Repo privado)', private: true },
    ],
  },
  {
    id: 'unad',
    kind: 'formacion',
    period: 'Actual · A distancia',
    title: 'Ingeniería de Sistemas',
    organization: 'UNAD — Universidad Nacional Abierta y a Distancia',
    role: 'Estudiante universitario (1.er semestre finalizado)',
    status: 'En curso',
    summary:
      'Formación profesional en curso modalidad a distancia mientras busco aportar en equipos de desarrollo web como Desarrollador Full Stack Junior.',
    achievements: ['1.er semestre finalizado.', 'Continuidad académica compatible con trabajo remoto o presencial.'],
    skills: ['Ingeniería de Software', 'Algoritmia', 'Arquitectura web', 'Bases de datos'],
    repos: [{ name: 'Joker8-h', url: 'https://github.com/Joker8-h/Joker8-h' }],
  },
  {
    id: 'propios',
    kind: 'proyectos',
    period: 'Continuo · Portafolio técnico',
    title: 'Proyectos Personales y Experimentación',
    organization: 'GitHub @Joker8-h (44 repositorios públicos)',
    role: 'Full Stack, Móvil, Bots & Visión Artificial',
    status: 'Continuo',
    summary:
      'Construcción continua de proyectos personales para profundizar en movilidad (DomiFlex + Android), visión artificial con YOLOv11/OpenCV, bots de WhatsApp, gestión de gimnasios y herramientas cuantitativas.',
    achievements: [
      '44 repositorios públicos documentados en GitHub.',
      'Integración práctica de Docker, OSRM Colombia, FastAPI, Next.js 15 y Playwright.',
    ],
    skills: ['Next.js 15', 'TypeScript', 'Python', 'FastAPI', 'YOLOv11', 'OpenCV', 'OSRM', 'Docker'],
    repos: [
      { name: 'domiflex-web', url: 'https://github.com/Joker8-h/domiflex-web' },
      { name: 'reconocimiento-placa', url: 'https://github.com/Joker8-h/reconocimiento-placa' },
      { name: 'BOT-WHATSAPP', url: 'https://github.com/Joker8-h/BOT-WHATSAPP' },
      { name: 'nyvora', url: 'https://github.com/Joker8-h/nyvora' },
      { name: 'quantbot', url: 'https://github.com/Joker8-h/quantbot' },
      { name: 'polla-mundialista', url: 'https://github.com/Joker8-h/polla-mundialista' },
    ],
  },
];

export const ENGINEERING_ACHIEVEMENTS: EngineeringAchievement[] = [
  {
    id: 'ach-sena',
    title: 'Etapa productiva SENA completada',
    description: 'Formación tecnológica en Análisis y Desarrollo de Software finalizada en 2026.',
    score: 1500,
    category: 'Formación',
    unlockedByDefault: true,
  },
  {
    id: 'ach-fantasias',
    title: 'Primer rol como Desarrollador Full Stack',
    description: '6 meses construyendo aplicaciones web, APIs REST y bases de datos en Fantasías & Trend.',
    score: 2000,
    category: 'Experiencia',
    unlockedByDefault: true,
  },
  {
    id: 'ach-repos',
    title: '44 repos públicos en GitHub',
    description: 'Proyectos reales y ejercicios publicados en github.com/Joker8-h.',
    score: 1500,
    category: 'Código',
    unlockedByDefault: true,
  },
  {
    id: 'ach-sandbox',
    title: 'Operador de laboratorio',
    description: 'Ejecutaste una simulación interactiva en vivo dentro de ArlysOS.',
    score: 750,
    category: 'Interactivo',
  },
  {
    id: 'ach-explorer',
    title: 'Navegante de consola',
    description: 'Recorriste al menos 3 secciones del portafolio en modo consola.',
    score: 750,
    category: 'Interactivo',
  },
  {
    id: 'ach-palette',
    title: 'Diseñador de temas',
    description: 'Cambiaste la paleta de acento de ArlysOS desde el selector de temas.',
    score: 500,
    category: 'Personalización',
  },
];
