import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Eye,
  FolderGit2,
  Mail,
  MapPin,
  Navigation,
  Play,
  Server,
  ShieldCheck,
  User,
  Wrench,
} from 'lucide-react';
import { CountUp } from '@/components/console/CountUp';
import { TiltCard } from '@/components/console/TiltCard';
import { DEVELOPER_PROFILE } from '@/data/profile';
import type { SandboxId } from '@/data/projects';
import type { ConsoleBladeId } from '@/hooks/useConsoleControls';
import { cn } from '@/lib/utils';

const ConsoleCoreWidget = lazy(() => import('@/components/console/ConsoleCoreWidget'));

export interface HomeTile {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: Array<{ label: string; value: string }>;
  primaryLabel: string;
  secondaryLabel: string;
  icon: 'user' | 'career' | 'domiflex' | 'vision' | 'arsenal' | 'connect';
  actionBlade?: ConsoleBladeId;
  sandboxId?: SandboxId;
  projectId?: string;
}

export const HOME_TILES: HomeTile[] = [
  {
    id: 'tile-about',
    tag: 'SOBRE MÍ',
    title: DEVELOPER_PROFILE.fullName,
    subtitle: `${DEVELOPER_PROFILE.role} · ${DEVELOPER_PROFILE.location}`,
    description: DEVELOPER_PROFILE.subheadline,
    metrics: [
      { label: 'Experiencia', value: '6 meses' },
      { label: 'Repos públicos', value: '44' },
      { label: 'Formación', value: 'SENA / UNAD' },
    ],
    primaryLabel: 'Ver Sobre Mí',
    secondaryLabel: 'Abrir CV',
    icon: 'user',
    actionBlade: 'sobre-mi',
  },
  {
    id: 'tile-career',
    tag: 'EXPERIENCIA',
    title: 'Fantasías & Trend (6 meses)',
    subtitle: 'Desarrollador Full Stack · Etapa productiva SENA (may–nov 2026)',
    description:
      'Analicé requerimientos y desarrollé aplicaciones web para Fantasías y su empresa asociada Trend. Construí interfaces web, integré APIs REST y trabajé con bases de datos.',
    metrics: [
      { label: 'Rol', value: 'Full Stack' },
      { label: 'Duración', value: '6 meses' },
      { label: 'Sector', value: 'Hoteles / Web' },
    ],
    primaryLabel: 'Explorar Línea de Tiempo',
    secondaryLabel: 'Ver Proyectos',
    icon: 'career',
    actionBlade: 'experiencia',
  },
  {
    id: 'tile-domiflex',
    tag: 'DEMO INTERACTIVA',
    title: 'DomiFlex & MOVIFLEXX',
    subtitle: 'Web React + Backend Node/Prisma + App Android + OSRM Colombia',
    description:
      'Plataforma de domicilios dividida en 5 repositorios públicos, incluyendo motor de rutas OSRM para Colombia y API facial en Python.',
    metrics: [
      { label: 'Repos públicos', value: '5' },
      { label: 'Clientes', value: 'Web + Móvil' },
      { label: 'Ruteo', value: 'OSRM MLD' },
    ],
    primaryLabel: 'Simular Ruta OSRM',
    secondaryLabel: 'Ver en Proyectos',
    icon: 'domiflex',
    sandboxId: 'osrm-routing',
    projectId: 'domiflex-ecosystem',
  },
  {
    id: 'tile-vision',
    tag: 'VISIÓN ARTIFICIAL',
    title: 'Visión YOLOv11 & Placas',
    subtitle: 'Python + YOLOv11 + OpenCV + WebRTC en Docker',
    description:
      'Detección de objetos y lectura de placas vehiculares combinando YOLOv11 con filtros de procesamiento de imagen en OpenCV.',
    metrics: [
      { label: 'Modelo', value: 'YOLOv11' },
      { label: 'Repos', value: '3 públicos' },
      { label: 'Entorno', value: 'Docker' },
    ],
    primaryLabel: 'Abrir Inspector YOLOv11',
    secondaryLabel: 'Ver en Proyectos',
    icon: 'vision',
    sandboxId: 'vision-yolo',
    projectId: 'vision-yolo-pipeline',
  },
  {
    id: 'tile-arsenal',
    tag: 'HERRAMIENTAS',
    title: 'Stack & Repositorios',
    subtitle: 'React, Next.js, TypeScript, Node.js, Express, Prisma y MySQL',
    description:
      'Explora mi loadout técnico organizado por nivel de dominio y conectado directamente con los repositorios donde aplico cada herramienta.',
    metrics: [
      { label: 'Principal', value: 'React / Node' },
      { label: 'ORM', value: 'Prisma' },
      { label: 'Repos', value: '44 públicos' },
    ],
    primaryLabel: 'Abrir Herramientas',
    secondaryLabel: 'Logros & GitHub',
    icon: 'arsenal',
    actionBlade: 'arsenal',
  },
  {
    id: 'tile-connect',
    tag: 'CONTACTO',
    title: 'Conectar & Hoja de Vida',
    subtitle: DEVELOPER_PROFILE.availability,
    description:
      'Disponible para integrarme a equipos de desarrollo web remotos o presenciales en Popayán mientras avanzo en Ingeniería de Sistemas en la UNAD.',
    metrics: [
      { label: 'Ciudad', value: 'Popayán' },
      { label: 'Horario', value: 'UTC-5' },
      { label: 'Estado', value: 'Disponible' },
    ],
    primaryLabel: 'Ir a Conectar',
    secondaryLabel: 'Abrir CV',
    icon: 'connect',
    actionBlade: 'conectar',
  },
];

const HOME_CAPABILITIES = [
  {
    title: 'Interfaces React & Next.js',
    detail: 'Vistas responsivas con TypeScript, Tailwind CSS y estados claros de carga, vacío y error.',
    icon: Code2,
  },
  {
    title: 'APIs REST con Node & Express',
    detail: 'Endpoints limpios, autenticación JWT, middlewares y validación estricta con Zod.',
    icon: Server,
  },
  {
    title: 'Bases de Datos Prisma & SQL',
    detail: 'Modelado relacional en MySQL y PostgreSQL, migraciones y consultas tipadas.',
    icon: Database,
  },
  {
    title: 'QA & Contenedores Docker',
    detail: 'Pruebas end-to-end con Playwright/Cypress y servicios organizados en Docker.',
    icon: ShieldCheck,
  },
];

const WORKFLOW_STEPS = [
  { n: '01', label: 'Requerimientos y Modelo SQL / Prisma' },
  { n: '02', label: 'API REST y Validación' },
  { n: '03', label: 'Interfaz Responsiva y Estados' },
  { n: '04', label: 'Pruebas E2E y Entrega' },
];

interface HomeBladeProps {
  focusedIndex: number;
  onFocusIndex: (idx: number) => void;
  onSelectBlade: (blade: ConsoleBladeId) => void;
  onOpenProject: (projectId: string) => void;
  onOpenSandbox: (id: SandboxId) => void;
  onOpenResume: () => void;
}

function TileIcon({ kind, className = 'h-5 w-5 text-accent' }: { kind: HomeTile['icon']; className?: string }) {
  switch (kind) {
    case 'user':
      return <User className={className} strokeWidth={1.5} />;
    case 'career':
      return <Briefcase className={className} strokeWidth={1.5} />;
    case 'domiflex':
      return <Navigation className={className} strokeWidth={1.5} />;
    case 'vision':
      return <Eye className={className} strokeWidth={1.5} />;
    case 'arsenal':
      return <Wrench className={className} strokeWidth={1.5} />;
    case 'connect':
      return <Mail className={className} strokeWidth={1.5} />;
  }
}

export function HomeBlade({
  focusedIndex,
  onFocusIndex,
  onSelectBlade,
  onOpenProject,
  onOpenSandbox,
  onOpenResume,
}: HomeBladeProps) {
  const safeIndex = ((focusedIndex % HOME_TILES.length) + HOME_TILES.length) % HOME_TILES.length;
  const active = HOME_TILES[safeIndex];

  const handlePrimary = (tile: HomeTile) => {
    if (tile.sandboxId) {
      onOpenSandbox(tile.sandboxId);
      return;
    }
    if (tile.actionBlade) {
      onSelectBlade(tile.actionBlade);
    }
  };

  const handleSecondary = (tile: HomeTile) => {
    if (tile.id === 'tile-about' || tile.id === 'tile-connect') {
      onOpenResume();
    } else if (tile.id === 'tile-career') {
      onSelectBlade('proyectos');
    } else if (tile.id === 'tile-arsenal') {
      onSelectBlade('github');
    } else if (tile.projectId) {
      onOpenProject(tile.projectId);
    } else {
      onSelectBlade('proyectos');
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="hairline-card flex flex-col justify-between rounded-2xl p-8 sm:p-10 lg:col-span-8">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
                  <TileIcon kind={active.icon} className="h-4 w-4 text-accent" />
                  <span>{active.tag}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <MapPin className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  {DEVELOPER_PROFILE.location}
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.12]">
                {active.title}
              </h1>
              <p className="mt-2 font-mono text-sm text-accent sm:text-base">{active.subtitle}</p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {active.description}
              </p>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-6 border-t border-border pt-6 sm:flex-row sm:items-end">
              <div className="flex flex-wrap gap-8">
                {active.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono text-2xl font-semibold text-foreground sm:text-3xl">
                      <CountUp value={m.value} />
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handlePrimary(active)}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
                >
                  {active.sandboxId ? (
                    <Play className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                  )}
                  <span>{active.primaryLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSecondary(active)}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <FolderGit2 className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                  <span>{active.secondaryLabel}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hairline-card flex flex-col justify-between rounded-2xl p-7 lg:col-span-4">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-mono uppercase tracking-wider text-muted-foreground">
              <Cpu className="h-4 w-4 text-accent" strokeWidth={1.5} />
              <span>Núcleo Interactivo 3D</span>
            </span>
            <span className="font-mono text-xs text-accent">ACTIVO</span>
          </div>

          <div className="my-4 h-64 w-full sm:h-72 lg:h-80">
            <Suspense
              fallback={
                <div className="h-full w-full animate-pulse rounded-xl border border-border bg-muted/40" />
              }
            >
              <ConsoleCoreWidget />
            </Suspense>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3.5 text-xs text-muted-foreground">
            <span>Usa Flechas o pasa el cursor</span>
            <span className="font-mono font-medium text-foreground">
              {safeIndex + 1} / {HOME_TILES.length}
            </span>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
          <span>ACCESO RÁPIDO DEL SISTEMA</span>
          <span>Presiona [Enter] o clic para abrir</span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {HOME_TILES.map((tile, idx) => {
            const focused = idx === safeIndex;
            return (
              <TiltCard key={tile.id} className="rounded-2xl">
                <motion.button
                  layout
                  type="button"
                  onMouseEnter={() => onFocusIndex(idx)}
                  onFocus={() => onFocusIndex(idx)}
                  onClick={() => {
                    onFocusIndex(idx);
                    handlePrimary(tile);
                  }}
                  animate={{ scale: focused ? 1.03 : 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className={cn(
                    'relative flex h-full min-h-[156px] w-full flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-150',
                    focused
                      ? 'border-accent bg-card'
                      : 'border-border bg-card/80 hover:border-foreground/30 hover:bg-card',
                  )}
                >
                  <div className="flex items-center justify-between">
                    <TileIcon kind={tile.icon} />
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        focused ? 'bg-accent' : 'bg-muted-foreground/40',
                      )}
                    />
                  </div>

                  <div className="mt-5">
                    <div className="font-mono text-xs text-muted-foreground">{tile.tag}</div>
                    <div className="mt-1 line-clamp-2 text-sm font-semibold tracking-tight text-foreground sm:text-base">
                      {tile.title}
                    </div>
                  </div>

                  {focused && (
                    <motion.span
                      layoutId="home-focus"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="mt-3 block h-0.5 w-full rounded-full bg-accent"
                    />
                  )}
                </motion.button>
              </TiltCard>
            );
          })}
        </div>
      </div>

      <section className="hairline-card rounded-2xl p-7 sm:p-9">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-accent">
              Qué Construyo & Flujo de Trabajo
            </div>
            <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Capacidad Full Stack de extremo a extremo
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectBlade('sobre-mi')}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <span>Conocer más sobre mí</span>
            <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-xl border border-border bg-background/70 p-5"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{cap.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.n}
              className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 px-4 py-3"
            >
              <span className="font-mono text-sm font-semibold text-accent">{step.n}</span>
              <span className="text-sm font-medium text-foreground">{step.label}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
