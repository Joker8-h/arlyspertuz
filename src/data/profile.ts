export interface TechSkill {
  id: string;
  name: string;
  layer: 'Frontend & Mobile' | 'Backend & Sistemas' | 'AI & Visión' | 'Datos & Cloud';
  level: 'Principal' | 'Intermedio' | 'En exploración';
  summary: string;
  keywords: string[];
  repos: Array<{ name: string; url?: string; private?: boolean }>;
}

export const DEVELOPER_PROFILE = {
  fullName: 'Arlys Alfonso Pertuz Villarreal',
  shortName: 'Arlys Pertuz',
  handle: '@Joker8-h',
  initials: 'AP',
  role: 'Desarrollador Full Stack',
  headline:
    'Construyo aplicaciones web completas: interfaces en React y Next.js, APIs REST en Node.js y bases de datos con Prisma.',
  subheadline:
    'Desarrollador de software Full Stack Junior con experiencia práctica en aplicaciones web empresariales. Trabajo con React, Next.js, TypeScript, Node.js, Express y Prisma para construir interfaces, integrar APIs REST y trabajar con bases de datos. Busco aportar a proyectos web mientras curso Ingeniería de Sistemas en la UNAD.',
  location: 'Popayán, Cauca · Colombia',
  timezone: 'UTC-5',
  availability: 'Disponible para trabajo remoto o presencial en Popayán',
  email: 'arlisalfonsopertuzvillareal@gmail.com',
  githubUrl: 'https://github.com/Joker8-h',
  linkedinUrl: 'https://www.linkedin.com/in/arlys-alfonso-pertuz-villarreal-9735513bb/',
  avatarUrl: 'https://avatars.githubusercontent.com/u/180974199?v=4',
  cvUrl: '/CV_Arlys_Pertuz_FullStack.pdf',
  metrics: [
    { label: 'Experiencia profesional', value: '6 meses', detail: 'Fantasías & Trend' },
    { label: 'Repos públicos', value: '44', detail: 'github.com/Joker8-h' },
    { label: 'Tecnólogo ADSO', value: 'SENA', detail: 'Formación finalizada 2026' },
    { label: 'Ing. de Sistemas', value: 'UNAD', detail: 'En curso' },
  ],
  pillars: [
    {
      title: 'Interfaces web',
      description:
        'Desarrollo de vistas y componentes reutilizables en React, Next.js y Tailwind CSS con manejo claro de estados de carga, vacío y error.',
    },
    {
      title: 'APIs y bases de datos',
      description:
        'Construcción e integración de APIs REST con Node.js y Express, validación con Zod y consultas tipadas mediante Prisma sobre MySQL y PostgreSQL.',
    },
    {
      title: 'Proyectos reales',
      description:
        'Participación en aplicaciones empresariales para Fantasías y su empresa asociada Trend, además de software para hoteles, restaurantes y logística.',
    },
  ],
} as const;

export const TECH_STACK_MATRIX: TechSkill[] = [
  {
    id: 'react-nextjs',
    name: 'React / Next.js',
    layer: 'Frontend & Mobile',
    level: 'Principal',
    summary:
      'Construcción de interfaces web modulares, enrutamiento con App Router, manejo de estado y consumo de APIs REST.',
    keywords: ['react', 'next.js'],
    repos: [
      { name: 'nyvora', url: 'https://github.com/Joker8-h/nyvora' },
      { name: 'polla-mundialista', url: 'https://github.com/Joker8-h/polla-mundialista' },
      { name: 'EXAMEN-REACT-ROUTER-DOM', url: 'https://github.com/Joker8-h/EXAMEN-REACT-ROUTER-DOM' },
    ],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    layer: 'Frontend & Mobile',
    level: 'Principal',
    summary:
      'Tipado estricto compartido entre interfaces React/Next.js, servicios backend y contratos validados con Zod.',
    keywords: ['typescript'],
    repos: [
      { name: 'fitzone-gim-gestion', url: 'https://github.com/Joker8-h/fitzone-gim-gestion' },
      { name: 'nyvora', url: 'https://github.com/Joker8-h/nyvora' },
      { name: 'ct-store', url: 'https://github.com/Joker8-h/ct-store' },
    ],
  },
  {
    id: 'nodejs-express',
    name: 'Node.js + Express (APIs REST)',
    layer: 'Backend & Sistemas',
    level: 'Principal',
    summary:
      'Diseño de endpoints REST, autenticación JWT, middlewares de validación y servicios en tiempo real con Socket.io.',
    keywords: ['node.js', 'express', 'nestjs'],
    repos: [
      { name: 'BOT-WHATSAPP', url: 'https://github.com/Joker8-h/BOT-WHATSAPP' },
      { name: 'domiflex-backend', url: 'https://github.com/Joker8-h/domiflex-backend' },
      { name: 'tokens_jwt', url: 'https://github.com/Joker8-h/tokens_jwt' },
    ],
  },
  {
    id: 'prisma-mysql',
    name: 'Prisma + MySQL',
    layer: 'Datos & Cloud',
    level: 'Principal',
    summary:
      'Modelado de esquemas relacionales, migraciones, relaciones y consultas tipadas con Prisma ORM.',
    keywords: ['prisma', 'mysql'],
    repos: [
      { name: 'prisma-campeonato', url: 'https://github.com/Joker8-h/prisma-campeonato' },
      { name: 'BACKENDMOVI', url: 'https://github.com/Joker8-h/BACKENDMOVI' },
      { name: 'polla-mundialista', url: 'https://github.com/Joker8-h/polla-mundialista' },
    ],
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    layer: 'Datos & Cloud',
    level: 'Principal',
    summary:
      'Control de versiones diario, ramas por funcionalidad, documentación técnica y organización de repositorios.',
    keywords: ['git', 'github'],
    repos: [
      { name: 'CRUD', url: 'https://github.com/Joker8-h/CRUD' },
      { name: 'domiflex-web', url: 'https://github.com/Joker8-h/domiflex-web' },
    ],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    layer: 'Frontend & Mobile',
    level: 'Intermedio',
    summary:
      'Maquetación responsiva, sistemas de diseño con tokens semánticos y componentes accesibles.',
    keywords: ['tailwind'],
    repos: [
      { name: 'polla-mundialista', url: 'https://github.com/Joker8-h/polla-mundialista' },
      { name: 'nyvora', url: 'https://github.com/Joker8-h/nyvora' },
    ],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    layer: 'Datos & Cloud',
    level: 'Intermedio',
    summary:
      'Bases de datos relacionales en aplicaciones multi-usuario, restricciones de integridad y respaldo.',
    keywords: ['postgresql'],
    repos: [
      { name: 'polla-mundialista', url: 'https://github.com/Joker8-h/polla-mundialista' },
      { name: 'nyvora', url: 'https://github.com/Joker8-h/nyvora' },
    ],
  },
  {
    id: 'docker',
    name: 'Docker',
    layer: 'Datos & Cloud',
    level: 'Intermedio',
    summary:
      'Contenerización de backends, bases de datos y servicios de Python/Node con Docker Compose.',
    keywords: ['docker'],
    repos: [
      { name: 'BOT-WHATSAPP', url: 'https://github.com/Joker8-h/BOT-WHATSAPP' },
      { name: 'domiflex-osrm', url: 'https://github.com/Joker8-h/domiflex-osrm' },
      { name: 'quantbot', url: 'https://github.com/Joker8-h/quantbot' },
    ],
  },
  {
    id: 'python-api',
    name: 'Python (FastAPI / Flask)',
    layer: 'Backend & Sistemas',
    level: 'Intermedio',
    summary:
      'APIs ligeras para procesamiento de imágenes, optimización de rutas y scripts de análisis.',
    keywords: ['python', 'fastapi', 'flask'],
    repos: [
      { name: 'domiflex-facial', url: 'https://github.com/Joker8-h/domiflex-facial' },
      { name: 'Optimizacion_Of_Rutas', url: 'https://github.com/Joker8-h/Optimizacion_Of_Rutas' },
    ],
  },
  {
    id: 'android',
    name: 'Android (Java)',
    layer: 'Frontend & Mobile',
    level: 'Intermedio',
    summary:
      'Aplicaciones móviles nativas para Android integradas con servicios REST y geolocalización.',
    keywords: ['android', 'java'],
    repos: [
      { name: 'MOVIFLEXX', url: 'https://github.com/Joker8-h/MOVIFLEXX' },
      { name: 'Ingles', url: 'https://github.com/Joker8-h/Ingles' },
    ],
  },
  {
    id: 'qa-e2e',
    name: 'Playwright & Cypress',
    layer: 'Datos & Cloud',
    level: 'Intermedio',
    summary:
      'Pruebas end-to-end para validar flujos de navegación, formularios y regresiones antes de entregar.',
    keywords: ['playwright', 'cypress'],
    repos: [
      { name: 'cypress', url: 'https://github.com/Joker8-h/cypress' },
      { name: 'polla-mundialista', url: 'https://github.com/Joker8-h/polla-mundialista' },
    ],
  },
  {
    id: 'go',
    name: 'Go',
    layer: 'Backend & Sistemas',
    level: 'En exploración',
    summary:
      'Uso práctico en servicios backend dentro del ecosistema empresarial privado TREND.',
    keywords: ['go'],
    repos: [{ name: 'TREND (Repo privado)', private: true }],
  },
  {
    id: 'yolo-opencv',
    name: 'YOLOv11 + OpenCV',
    layer: 'AI & Visión',
    level: 'En exploración',
    summary:
      'Detección de objetos, lectura de placas vehiculares y verificación facial básica en Python.',
    keywords: ['yolo', 'opencv', 'webrtc'],
    repos: [
      { name: 'reconocimiento-placa', url: 'https://github.com/Joker8-h/reconocimiento-placa' },
      { name: 'Reconocimiento_de_objetos', url: 'https://github.com/Joker8-h/Reconocimiento_de_objetos' },
      { name: 'domiflex-facial', url: 'https://github.com/Joker8-h/domiflex-facial' },
    ],
  },
  {
    id: 'osrm',
    name: 'OSRM (Geo-ruteo)',
    layer: 'Backend & Sistemas',
    level: 'En exploración',
    summary:
      'Configuración y contenedor de OSRM con mapa vial de Colombia para cálculo de rutas de domicilios.',
    keywords: ['osrm'],
    repos: [
      { name: 'domiflex-osrm', url: 'https://github.com/Joker8-h/domiflex-osrm' },
      { name: 'osrm-colombia', url: 'https://github.com/Joker8-h/osrm-colombia' },
    ],
  },
  {
    id: 'bots-llms',
    name: 'Bots WhatsApp + LLMs',
    layer: 'AI & Visión',
    level: 'En exploración',
    summary:
      'Automatización de respuestas y agendamiento conectando Node.js con APIs conversacionales.',
    keywords: ['whatsapp', 'openai', 'llm'],
    repos: [
      { name: 'BOT-WHATSAPP', url: 'https://github.com/Joker8-h/BOT-WHATSAPP' },
      { name: 'nyvora', url: 'https://github.com/Joker8-h/nyvora' },
    ],
  },
];
