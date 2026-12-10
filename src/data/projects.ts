export type ProjectCategory =
  | 'Todos'
  | 'SaaS & AI'
  | 'Sistemas Distribuidos'
  | 'Computer Vision'
  | 'Quant & Commerce';

export type SandboxId = 'osrm-routing' | 'vision-yolo' | 'whatsapp-agent';

export type ProjectPreviewKind =
  | 'domiflex'
  | 'trend'
  | 'plates'
  | 'nyvora'
  | 'bot'
  | 'quantbot'
  | 'commerce';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  featured?: boolean;
  previewKind: ProjectPreviewKind;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  year: string;
  status: string;
  visibility: 'Público' | 'Repositorio Privado' | 'Ecosistema Mixto';
  cover: { code: string };
  summary: string;
  problemSolved: string;
  myContribution: string;
  howItWorks: string;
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
    id: 'domiflex-ecosystem',
    slug: 'domiflex',
    featured: true,
    previewKind: 'domiflex',
    title: 'DomiFlex & MOVIFLEXX — Movilidad y Domicilios',
    subtitle: 'Panel web React, API Node/Express/Prisma, app Android, motor OSRM y API Facial',
    category: 'Sistemas Distribuidos',
    year: '2026',
    status: '5 repos públicos',
    visibility: 'Público',
    cover: { code: 'DF' },
    summary:
      'Ecosistema de domicilios y entregas urbanas en 5 repositorios públicos: panel web en React 18, backend en Node.js/Express/Prisma, app Android en Java (MOVIFLEXX), motor de rutas OSRM para Colombia y API facial en Python.',
    problemSolved:
      'Coordina solicitudes de envío, asignación de repartidores cercanos y cálculo real de distancia/tiempo urbano sin depender de tarifas externas por cada ruta.',
    myContribution:
      'Construí los módulos web en React + Leaflet, la API REST con Node.js, Express y Prisma ORM, la aplicación móvil Android en Java y la integración con OSRM Colombia y verificación facial en Python/OpenCV.',
    howItWorks:
      'El cliente crea un pedido en web o Android; el backend calcula distancia y ETA consultando el nodo OSRM, verifica identidad en OpenCV y transmite el estado por Socket.io en tiempo real.',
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
    id: 'trend-ai',
    slug: 'trend-ai',
    featured: true,
    previewKind: 'trend',
    title: 'TREND AI — Plataforma Multi-Tenant & WhatsApp',
    subtitle: 'Desarrollado durante mi etapa productiva en Fantasías & Trend (6 meses)',
    category: 'SaaS & AI',
    year: '2026',
    status: 'Proyecto empresarial',
    visibility: 'Repositorio Privado',
    cover: { code: 'TR' },
    summary:
      'Plataforma web empresarial en la que participé durante mi etapa productiva en Fantasías y su empresa asociada Trend: interfaces web en Next.js, integración de APIs REST, bases de datos y automatización por WhatsApp.',
    problemSolved:
      'Centraliza reservas, atención automática de clientes por WhatsApp y generación de enlaces de pago para comercios que antes gestionaban citas y cobros de forma manual.',
    myContribution:
      'Analicé requerimientos con el equipo y desarrollé interfaces administrativas en Next.js + TypeScript, formularios con validación, consumo de APIs REST y consultas con bases de datos PostgreSQL.',
    howItWorks:
      'El usuario escribe por WhatsApp; el webhook procesa la intención, consulta disponibilidad por comercio en PostgreSQL, responde automáticamente y genera enlace de pago Wompi.',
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
    id: 'vision-yolo-pipeline',
    slug: 'deteccion-placas',
    featured: true,
    previewKind: 'plates',
    title: 'Detección de placas y Visión Artificial',
    subtitle: 'YOLOv11, procesamiento de imagen con OpenCV y video WebRTC en Docker',
    category: 'Computer Vision',
    year: '2026',
    status: '3 repos públicos',
    visibility: 'Público',
    cover: { code: 'CV' },
    summary:
      'Repositorios en Python orientados a detección vehicular y lectura automática de placas combinando YOLOv11, filtros de normalización en OpenCV, streaming WebRTC y servicios Flask/FastAPI en Docker.',
    problemSolved:
      'Automatiza la detección de vehículos y extracción de texto de placas desde video en vivo para control de acceso y monitoreo sin digitación manual.',
    myContribution:
      'Implementé el pipeline de detección con YOLOv11, el preprocesamiento de contraste y umbralización en OpenCV para aislar la placa, y los endpoints Flask/FastAPI contenerizados en Docker.',
    howItWorks:
      'La cámara envía fotogramas por WebRTC; YOLOv11 ubica el vehículo y su placa (ROI), OpenCV aplica filtros de nitidez/contraste y el módulo OCR devuelve la matrícula detectada con su porcentaje de confianza.',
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
    id: 'nyvora-os',
    slug: 'nyvora',
    previewKind: 'nyvora',
    title: 'Nexora (nyvora) — Sistema de Gestión Modular',
    subtitle: 'Monorepo con Next.js 15, NestJS, Prisma ORM y asistente Nova',
    category: 'SaaS & AI',
    year: '2026',
    status: 'Repo público',
    visibility: 'Público',
    cover: { code: 'NX' },
    summary:
      'Plataforma de gestión empresarial modular que integra módulos de CRM, ventas, inventario, finanzas y talento humano con un asistente conversacional conectado a OpenAI API.',
    problemSolved:
      'Unifica en una sola arquitectura modular la operación administrativa de pymes que normalmente trabajan con hojas de cálculo dispersas.',
    myContribution:
      'Estructuré el monorepo Next.js 15 + NestJS, modelé el esquema relacional en PostgreSQL con Prisma ORM y diseñé la interfaz modular con Tailwind CSS y shadcn/ui.',
    howItWorks:
      'Cada área (CRM, ventas, inventario y finanzas) opera sobre módulos NestJS desacoplados conectados a PostgreSQL y consultables desde el panel web o mediante el asistente Nova.',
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
    id: 'bot-whatsapp-fitzone',
    slug: 'bot-whatsapp',
    previewKind: 'bot',
    title: 'BOT-WHATSAPP & Fitzone Gestión',
    subtitle: 'Automatización de atención por WhatsApp y gestión de gimnasios',
    category: 'SaaS & AI',
    year: '2026',
    status: '2 repos públicos',
    visibility: 'Público',
    cover: { code: 'BW' },
    summary:
      'Arquitectura frontend + backend con Node.js, Express y Docker Compose para bots de atención por WhatsApp, y sistema web Fitzone en TypeScript para gestión de miembros y mensualidades.',
    problemSolved:
      'Automatiza respuestas frecuentes en canales de WhatsApp y digitaliza el control de membresías, vencimientos y pagos en gimnasios locales.',
    myContribution:
      'Separé el servicio webhook en Node.js/Express del panel de administración web en Docker Compose, y desarrollé Fitzone completo en React + TypeScript con persistencia SQLite.',
    howItWorks:
      'El administrador define flujos y plantillas desde el panel web; la API en Node.js recibe mensajes entrantes, responde al instante y registra movimientos de clientes.',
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
    slug: 'quantbot',
    previewKind: 'quantbot',
    title: 'QuantBot — Backtesting y Gestión de Riesgo',
    subtitle: 'Proyecto en Python para estrategias, métricas y simulaciones',
    category: 'Quant & Commerce',
    year: '2026',
    status: 'Repo público',
    visibility: 'Público',
    cover: { code: 'QB' },
    summary:
      'Proyecto personal en Python con módulos de indicadores, backtesting, validación Walk-Forward, simulación Monte Carlo y pruebas con Pytest dentro de contenedores Docker.',
    problemSolved:
      'Permite evaluar reglas cuantitativas y exposición al riesgo sobre series históricas antes de arriesgar capital en estrategias reales.',
    myContribution:
      'Programé los módulos de indicadores técnicos, el motor de backtesting con validación Walk-Forward y simulación Monte Carlo, junto con la suite de pruebas en Pytest.',
    howItWorks:
      'El usuario carga datos históricos y parámetros de riesgo; el motor ejecuta simulaciones paso a paso y calcula métricas como drawdown, retorno y estabilidad estadística.',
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
    slug: 'comercio-hoteles',
    previewKind: 'commerce',
    title: 'Fantasías, Hotel Aramí, MACHOXXX & Polla Mundialista',
    subtitle: 'Aplicaciones comerciales, hotelería y plataforma web con Prisma',
    category: 'Quant & Commerce',
    year: '2026',
    status: 'Ecosistema Mixto',
    visibility: 'Ecosistema Mixto',
    cover: { code: 'CM' },
    summary:
      'Proyectos web enfocados en comercio y reservas: contribuciones en aplicaciones para Fantasías, hoteles y restaurantes durante la etapa productiva, además del repo público Polla Mundialista en Next.js + Prisma.',
    problemSolved:
      'Brinda presencia web, catálogos administrables y flujo de reservas o pronósticos con control de usuarios y validación de datos.',
    myContribution:
      'Construí vistas responsivas en Next.js/React + TypeScript, validaciones de formularios, manejo de roles con Prisma/PostgreSQL y pruebas E2E con Playwright en Polla Mundialista.',
    howItWorks:
      'Los visitantes exploran habitaciones, productos o marcadores desde web o móvil, envían reservas o registros validados y los administradores gestionan estados desde el panel.',
    architectureNotes: [
      'Construcción de interfaces responsivas, manejo de roles, formularios validados y conexión con pasarelas de pago.',
      'Polla Mundialista usa Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma y Playwright.',
    ],
    metrics: [
      { label: 'Stack Web', value: 'Next.js + Prisma' },
      { label: 'Sector', value: 'Comercio & Hoteles' },
      { label: 'Público', value: '2 repos + 3 priv.' },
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
