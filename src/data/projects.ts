export type ProjectCategory =
  | 'Todos'
  | 'SaaS & AI'
  | 'Sistemas Distribuidos'
  | 'Computer Vision'
  | 'Quant & Commerce';

export type SandboxId = 'osrm-routing' | 'vision-yolo' | 'whatsapp-agent';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  status: string;
  visibility: 'Público' | 'Repositorio Privado' | 'Ecosistema Mixto';
  cover: { code: string };
  summary: string;
  architectureNotes: string[];
  metrics: Array<{ label: string; value: string }>;
  stack: string[];
  links: ProjectLink[];
  privateRepos?: string[];
  sandboxId?: SandboxId;
  sandboxLabel?: string;
}

export interface TopologyNode {
  id: string;
  label: string;
  sublabel: string;
  x: number;
  y: number;
  protocol: string;
  latency: string;
  role: string;
  tech: string[];
}

export interface TopologyEdge {
  from: string;
  to: string;
  label: string;
}

export interface ArchitectureTopology {
  id: 'trend' | 'domiflex' | 'vision';
  name: string;
  caption: string;
  nodes: TopologyNode[];
  edges: TopologyEdge[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'trend-ai',
    title: 'TREND AI — Plataforma Multi-Tenant & WhatsApp',
    subtitle: 'Desarrollado durante la etapa productiva en Fantasías & Trend',
    category: 'SaaS & AI',
    year: '2026',
    status: 'Proyecto empresarial',
    visibility: 'Repositorio Privado',
    cover: { code: 'TR' },
    summary:
      'Plataforma web empresarial en la que participé durante mi etapa productiva en Fantasías y su empresa asociada Trend: interfaces web en Next.js, integración de APIs REST, bases de datos y automatización por WhatsApp.',
    architectureNotes: [
      'Interfaces web en Next.js App Router + TypeScript + Tailwind CSS y componentes shadcn/ui.',
      'Backend con servicios en Go y PostgreSQL para aislamiento por organización y agenda.',
      'Flujos conectados a WhatsApp Cloud API y pasarela de pagos Wompi.',
    ],
    metrics: [
      { label: 'Empresa', value: 'Fantasías / Trend' },
      { label: 'Duración', value: '6 meses' },
      { label: 'Código', value: 'Repo privado' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Go', 'PostgreSQL', 'WhatsApp API', 'Wompi'],
    links: [],
    privateRepos: ['TREND'],
    sandboxId: 'whatsapp-agent',
    sandboxLabel: 'Simular Agente WhatsApp',
  },
  {
    id: 'domiflex-ecosystem',
    title: 'DomiFlex & MOVIFLEXX — Movilidad y Domicilios',
    subtitle: 'Web en React, Backend Express/Prisma, app Android, OSRM y API Facial',
    category: 'Sistemas Distribuidos',
    year: '2026',
    status: '5 repos públicos',
    visibility: 'Público',
    cover: { code: 'DF' },
    summary:
      'Ecosistema de movilidad y entregas urbanas dividido en 5 repositorios públicos: cliente web en React 18, backend en Node.js/Express/Prisma, app móvil Android en Java, nodo OSRM con mapa de Colombia y API facial en Python.',
    architectureNotes: [
      'domiflex-web y domiflex-backend conectados por API REST y Socket.io con mapas Leaflet.',
      'domiflex-osrm empaqueta OSRM con algoritmo MLD sobre el grafo vial de Colombia.',
      'domiflex-facial expone endpoints en Python/OpenCV para registro y verificación de rostros.',
    ],
    metrics: [
      { label: 'Repos públicos', value: '5 repos' },
      { label: 'Clientes', value: 'Web + Android' },
      { label: 'Ruteo', value: 'OSRM MLD' },
    ],
    stack: ['React', 'Node.js', 'Express', 'Prisma', 'Android', 'Java', 'Python', 'OpenCV', 'OSRM', 'Docker'],
    links: [
      { label: 'domiflex-web', url: 'https://github.com/Joker8-h/domiflex-web' },
      { label: 'domiflex-backend', url: 'https://github.com/Joker8-h/domiflex-backend' },
      { label: 'MOVIFLEXX', url: 'https://github.com/Joker8-h/MOVIFLEXX' },
      { label: 'domiflex-osrm', url: 'https://github.com/Joker8-h/domiflex-osrm' },
      { label: 'domiflex-facial', url: 'https://github.com/Joker8-h/domiflex-facial' },
    ],
    sandboxId: 'osrm-routing',
    sandboxLabel: 'Simular Ruta OSRM',
  },
  {
    id: 'nyvora-os',
    title: 'Nexora (nyvora) — Sistema de Gestión Modular',
    subtitle: 'Monorepo con Next.js 15, NestJS, Prisma ORM y asistente Nova',
    category: 'SaaS & AI',
    year: '2026',
    status: 'Repo público',
    visibility: 'Público',
    cover: { code: 'NX' },
    summary:
      'Plataforma de gestión empresarial modular que integra módulos de CRM, ventas, inventario, finanzas y talento humano con un asistente conversacional conectado a OpenAI API.',
    architectureNotes: [
      'Monorepo organizado con Next.js 15 + Tailwind + shadcn/ui en frontend y NestJS en backend.',
      'Persistencia relacional con PostgreSQL y Prisma ORM.',
    ],
    metrics: [
      { label: 'Frontend', value: 'Next.js 15' },
      { label: 'Backend', value: 'NestJS' },
      { label: 'ORM', value: 'Prisma' },
    ],
    stack: ['Next.js 15', 'React', 'NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'OpenAI'],
    links: [{ label: 'nyvora', url: 'https://github.com/Joker8-h/nyvora' }],
  },
  {
    id: 'vision-yolo-pipeline',
    title: 'Visión Artificial — Detección y Lectura de Placas',
    subtitle: 'YOLOv11, procesamiento de imágenes con OpenCV y video WebRTC',
    category: 'Computer Vision',
    year: '2026',
    status: '3 repos públicos',
    visibility: 'Público',
    cover: { code: 'CV' },
    summary:
      'Conjunto de repositorios en Python orientados a detección de objetos y reconocimiento de placas vehiculares combinando YOLOv11, OpenCV, Flask y streaming WebRTC en contenedores Docker.',
    architectureNotes: [
      'Detección de región de interés con YOLOv11 y filtros de normalización en OpenCV.',
      'Empaquetado en Docker junto a un servicio complementario para optimización de rutas.',
    ],
    metrics: [
      { label: 'Detección', value: 'YOLOv11' },
      { label: 'Imagen', value: 'OpenCV' },
      { label: 'Repos', value: '3 públicos' },
    ],
    stack: ['Python', 'YOLOv11', 'OpenCV', 'WebRTC', 'Flask', 'FastAPI', 'Docker'],
    links: [
      { label: 'reconocimiento-placa', url: 'https://github.com/Joker8-h/reconocimiento-placa' },
      { label: 'Reconocimiento_de_objetos', url: 'https://github.com/Joker8-h/Reconocimiento_de_objetos' },
      { label: 'Optimizacion_Of_Rutas', url: 'https://github.com/Joker8-h/Optimizacion_Of_Rutas' },
    ],
    sandboxId: 'vision-yolo',
    sandboxLabel: 'Abrir Inspector YOLOv11',
  },
  {
    id: 'bot-whatsapp-fitzone',
    title: 'BOT-WHATSAPP & Fitzone Gestión',
    subtitle: 'Automatización de atención por WhatsApp y gestión de gimnasios',
    category: 'SaaS & AI',
    year: '2026',
    status: '2 repos públicos',
    visibility: 'Público',
    cover: { code: 'BW' },
    summary:
      'Arquitectura frontend + backend con Node.js, Express y Docker Compose para bots de atención por WhatsApp, y sistema web Fitzone en TypeScript para gestión de miembros y mensualidades.',
    architectureNotes: [
      'BOT-WHATSAPP separa API en Node.js y panel web orquestados con docker-compose.yml.',
      'fitzone-gim-gestion integra cliente React/TypeScript con servidor Express y SQLite.',
    ],
    metrics: [
      { label: 'Backend', value: 'Node / Express' },
      { label: 'Contenedor', value: 'Docker Compose' },
      { label: 'Repos', value: '2 públicos' },
    ],
    stack: ['Node.js', 'TypeScript', 'Express', 'React', 'WhatsApp', 'Docker'],
    links: [
      { label: 'BOT-WHATSAPP', url: 'https://github.com/Joker8-h/BOT-WHATSAPP' },
      { label: 'fitzone-gim-gestion', url: 'https://github.com/Joker8-h/fitzone-gim-gestion' },
    ],
    sandboxId: 'whatsapp-agent',
    sandboxLabel: 'Simular Flujo WhatsApp',
  },
  {
    id: 'quantbot-engine',
    title: 'QuantBot — Backtesting y Gestión de Riesgo',
    subtitle: 'Proyecto en Python para estrategias, métricas y simulaciones',
    category: 'Quant & Commerce',
    year: '2026',
    status: 'Repo público',
    visibility: 'Público',
    cover: { code: 'QB' },
    summary:
      'Proyecto personal en Python con módulos de indicadores, backtesting, validación Walk-Forward, simulación Monte Carlo y pruebas con Pytest dentro de contenedores Docker.',
    architectureNotes: [
      'Separación modular entre recolección de datos, estrategia, métricas y backend/frontend.',
      'Suite de pruebas unitarias con Pytest para verificar cálculo de riesgo.',
    ],
    metrics: [
      { label: 'Lenguaje', value: 'Python' },
      { label: 'Pruebas', value: 'Pytest' },
      { label: 'Simulación', value: 'Monte Carlo' },
    ],
    stack: ['Python', 'Docker', 'Pytest', 'Nginx'],
    links: [{ label: 'quantbot', url: 'https://github.com/Joker8-h/quantbot' }],
  },
  {
    id: 'commerce-platforms',
    title: 'Fantasías, Hotel Aramí, MACHOXXX & Polla Mundialista',
    subtitle: 'Aplicaciones comerciales, hotelería y plataforma web con Prisma',
    category: 'Quant & Commerce',
    year: '2026',
    status: 'Ecosistema Mixto',
    visibility: 'Ecosistema Mixto',
    cover: { code: 'CM' },
    summary:
      'Proyectos web enfocados en comercio y reservas: contribuciones en aplicaciones para Fantasías, hoteles y restaurantes durante la etapa productiva, además del repo público Polla Mundialista en Next.js + Prisma.',
    architectureNotes: [
      'Construcción de interfaces responsivas, manejo de roles, formularios validados y conexión con pasarelas de pago.',
      'Polla Mundialista usa Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma y Playwright.',
    ],
    metrics: [
      { label: 'Stack Web', value: 'Next.js + Prisma' },
      { label: 'Sector', value: 'Comercio & Hoteles' },
      { label: 'Público', value: '1 repo + 3 priv.' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'Playwright'],
    links: [
      { label: 'polla-mundialista', url: 'https://github.com/Joker8-h/polla-mundialista' },
      { label: 'ct-store', url: 'https://github.com/Joker8-h/ct-store' },
    ],
    privateRepos: ['fantasias-page', 'hotel-arami', 'machoxxx'],
  },
];

export const ARCHITECTURE_TOPOLOGIES: ArchitectureTopology[] = [
  {
    id: 'trend',
    name: 'TREND (Fantasías & Trend)',
    caption: 'Flujo entre interfaz Next.js, API, cola de trabajos, PostgreSQL y canal WhatsApp.',
    nodes: [
      {
        id: 'meta',
        label: 'WhatsApp Cloud API',
        sublabel: 'Webhooks y mensajes',
        x: 12,
        y: 26,
        protocol: 'HTTPS / Webhook',
        latency: 'API Oficial',
        role: 'Recepción y envío de mensajes y notificaciones de estado.',
        tech: ['WhatsApp API', 'Webhooks'],
      },
      {
        id: 'api',
        label: 'Backend API',
        sublabel: 'REST + Validación',
        x: 48,
        y: 26,
        protocol: 'REST / JSON',
        latency: 'Core API',
        role: 'Lógica de negocio por organización, autenticación y endpoints.',
        tech: ['Go / Node.js', 'REST'],
      },
      {
        id: 'worker',
        label: 'Worker Asíncrono',
        sublabel: 'Colas y recordatorios',
        x: 48,
        y: 74,
        protocol: 'Queue Tasks',
        latency: 'Background',
        role: 'Procesamiento en segundo plano de respuestas y eventos.',
        tech: ['Workers', 'Queues'],
      },
      {
        id: 'pg',
        label: 'PostgreSQL',
        sublabel: 'Datos por comercio',
        x: 85,
        y: 50,
        protocol: 'SQL Pool',
        latency: 'Relacional',
        role: 'Almacenamiento de citas, usuarios y registros contables.',
        tech: ['PostgreSQL', 'SQL'],
      },
      {
        id: 'web',
        label: 'Panel Web (Next.js)',
        sublabel: 'TypeScript + Tailwind',
        x: 12,
        y: 74,
        protocol: 'SSR / App Router',
        latency: 'Frontend',
        role: 'Panel administrativo, formularios y vistas para el negocio.',
        tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      },
    ],
    edges: [
      { from: 'meta', to: 'api', label: 'Webhook' },
      { from: 'web', to: 'api', label: 'REST' },
      { from: 'api', to: 'worker', label: 'Job' },
      { from: 'api', to: 'pg', label: 'Query' },
      { from: 'worker', to: 'pg', label: 'Sync' },
    ],
  },
  {
    id: 'domiflex',
    name: 'DomiFlex & MOVIFLEXX',
    caption: 'Comunicación entre cliente web/móvil, API Node/Prisma, nodo OSRM y API Facial.',
    nodes: [
      {
        id: 'clients',
        label: 'Web + Android',
        sublabel: 'React 18 & MOVIFLEXX',
        x: 12,
        y: 48,
        protocol: 'HTTP + Socket.io',
        latency: 'Clientes',
        role: 'Panel web con mapas Leaflet y app Android en Java para conductores.',
        tech: ['React', 'Android Java', 'Socket.io'],
      },
      {
        id: 'backend',
        label: 'domiflex-backend',
        sublabel: 'Node.js · Express · Prisma',
        x: 48,
        y: 48,
        protocol: 'REST + WebSocket',
        latency: 'Orquestador',
        role: 'Gestión de pedidos, usuarios y coordinación de servicios.',
        tech: ['Node.js', 'Express', 'Prisma'],
      },
      {
        id: 'osrm',
        label: 'domiflex-osrm',
        sublabel: 'OSRM Colombia MLD',
        x: 84,
        y: 22,
        protocol: 'HTTP :5000',
        latency: 'Geo-Routing',
        role: 'Cálculo de rutas y distancias sobre el mapa vial de Colombia.',
        tech: ['OSRM', 'Docker'],
      },
      {
        id: 'facial',
        label: 'domiflex-facial',
        sublabel: 'Python · OpenCV',
        x: 84,
        y: 76,
        protocol: 'REST / Multipart',
        latency: 'Biometría',
        role: 'Registro y verificación facial de conductores.',
        tech: ['Python', 'OpenCV'],
      },
    ],
    edges: [
      { from: 'clients', to: 'backend', label: 'REST / WS' },
      { from: 'backend', to: 'osrm', label: '/route/v1' },
      { from: 'backend', to: 'facial', label: '/verify' },
    ],
  },
  {
    id: 'vision',
    name: 'Visión Artificial (YOLO)',
    caption: 'Flujo de captura de video, detección de placa con YOLOv11, filtro OpenCV y API.',
    nodes: [
      {
        id: 'cam',
        label: 'Fuente de Video',
        sublabel: 'WebRTC / Cámara',
        x: 12,
        y: 50,
        protocol: 'WebRTC',
        latency: 'Stream',
        role: 'Captura de fotogramas para análisis visual.',
        tech: ['WebRTC'],
      },
      {
        id: 'yolo',
        label: 'YOLOv11',
        sublabel: 'Detección de objetos',
        x: 46,
        y: 28,
        protocol: 'Python',
        latency: 'Inferencia',
        role: 'Ubicación del vehículo y recorte de la placa.',
        tech: ['Python', 'YOLOv11'],
      },
      {
        id: 'opencv',
        label: 'OpenCV',
        sublabel: 'Filtros y lectura',
        x: 46,
        y: 74,
        protocol: 'Pipeline',
        latency: 'Procesamiento',
        role: 'Normalización de imagen y extracción de caracteres.',
        tech: ['OpenCV'],
      },
      {
        id: 'dispatch',
        label: 'API Flask / Docker',
        sublabel: 'Registro de eventos',
        x: 85,
        y: 50,
        protocol: 'REST',
        latency: 'Backend',
        role: 'Entrega de resultados detectados a la interfaz o sistema.',
        tech: ['Flask', 'Docker'],
      },
    ],
    edges: [
      { from: 'cam', to: 'yolo', label: 'Frames' },
      { from: 'yolo', to: 'opencv', label: 'ROI' },
      { from: 'opencv', to: 'dispatch', label: 'Texto' },
      { from: 'yolo', to: 'dispatch', label: 'Datos' },
    ],
  },
];
