import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Code2,
  Cpu,
  Database,
  Download,
  Eye,
  FolderGit2,
  Mail,
  MapPin,
  Navigation,
  Play,
  Server,
  ShieldCheck,
  Terminal,
  User,
  Wrench,
} from 'lucide-react';
import { CountUp } from '@/components/console/CountUp';
import { TiltCard } from '@/components/console/TiltCard';
import { ProjectVisualPreview } from '@/components/projects/ProjectVisualPreview';
import { DEVELOPER_PROFILE } from '@/data/profile';
import { PROJECTS, type SandboxId } from '@/data/projects';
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
    tag: 'PRESENTACIÓN',
    title: DEVELOPER_PROFILE.fullName,
    subtitle: `${DEVELOPER_PROFILE.role} · ${DEVELOPER_PROFILE.location}`,
    description: DEVELOPER_PROFILE.subheadline,
    metrics: [
      { label: 'Experiencia', value: '6 meses' },
      { label: 'Repos públicos', value: '44' },
      { label: 'Formación', value: 'SENA / UNAD' },
    ],
    primaryLabel: 'Ver proyectos',
    secondaryLabel: 'Descargar CV',
    icon: 'user',
    actionBlade: 'proyectos',
  },
  {
    id: 'tile-domiflex',
    tag: 'CASO DESTACADO #1',
    title: 'DomiFlex & MOVIFLEXX',
    subtitle: 'Web React + Backend Node/Prisma + App Android + OSRM Colombia',
    description:
      'Plataforma de domicilios en 5 repositorios públicos con mapa de entregas, cálculo de rutas OSRM y verificación facial en Python.',
    metrics: [
      { label: 'Repos públicos', value: '5' },
      { label: 'Clientes', value: 'Web + Móvil' },
      { label: 'Ruteo', value: 'OSRM MLD' },
    ],
    primaryLabel: 'Simular Ruta OSRM',
    secondaryLabel: 'Abrir ficha DomiFlex',
    icon: 'domiflex',
    sandboxId: 'osrm-routing',
    projectId: 'domiflex-ecosystem',
  },
  {
    id: 'tile-career',
    tag: 'CASO DESTACADO #2',
    title: 'TREND AI & Fantasías (6 meses)',
    subtitle: 'Desarrollador Full Stack · Etapa productiva SENA (may–nov 2026)',
    description:
      'Interfaces Next.js + TypeScript, APIs REST, bases de datos y automatización de citas y pagos Wompi por WhatsApp.',
    metrics: [
      { label: 'Rol', value: 'Full Stack' },
      { label: 'Duración', value: '6 meses' },
      { label: 'Sector', value: 'Comercio / Web' },
    ],
    primaryLabel: 'Abrir ficha TREND AI',
    secondaryLabel: 'Simular Agente',
    icon: 'career',
    projectId: 'trend-ai',
  },
  {
    id: 'tile-vision',
    tag: 'CASO DESTACADO #3',
    title: 'Detección de Placas & YOLOv11',
    subtitle: 'Python + YOLOv11 + OpenCV + WebRTC en Docker',
    description:
      'Detección vehicular y lectura de placas combinando YOLOv11 con filtros de normalización en OpenCV y API Flask/FastAPI.',
    metrics: [
      { label: 'Modelo', value: 'YOLOv11' },
      { label: 'Repos', value: '3 públicos' },
      { label: 'Entorno', value: 'Docker' },
    ],
    primaryLabel: 'Abrir Inspector YOLOv11',
    secondaryLabel: 'Abrir ficha Placas',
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
      'Loadout técnico organizado por nivel de dominio y conectado directamente con los repositorios donde aplico cada herramienta.',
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
      'Disponible para equipos remotos o presenciales en Popayán mientras avanzo en Ingeniería de Sistemas en la UNAD.',
    metrics: [
      { label: 'Ciudad', value: 'Popayán' },
      { label: 'Horario', value: 'UTC-5' },
      { label: 'Estado', value: 'Disponible' },
    ],
    primaryLabel: 'Ir a Conectar',
    secondaryLabel: 'Descargar CV',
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

interface HomeBladeProps {
  focusedIndex: number;
  onFocusIndex: (idx: number) => void;
  onSelectBlade: (blade: ConsoleBladeId) => void;
  onOpenProject: (projectId: string) => void;
  onOpenSandbox: (id: SandboxId) => void;
  onOpenResume: () => void;
  onReplayBoot: () => void;
}

function TileIcon({
  kind,
  className = 'h-5 w-5 text-accent',
}: {
  kind: HomeTile['icon'];
  className?: string;
}) {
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
  onReplayBoot,
}: HomeBladeProps) {
  const safeIndex = ((focusedIndex % HOME_TILES.length) + HOME_TILES.length) % HOME_TILES.length;
  const active = HOME_TILES[safeIndex];
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);
  const [introPulseDone, setIntroPulseDone] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setIntroPulseDone(true), 1600);
    return () => window.clearTimeout(id);
  }, []);

  const handlePrimary = (tile: HomeTile) => {
    if (tile.sandboxId) {
      onOpenSandbox(tile.sandboxId);
      return;
    }
    if (tile.projectId) {
      onOpenProject(tile.projectId);
      return;
    }
    if (tile.actionBlade) {
      onSelectBlade(tile.actionBlade);
    }
  };

  const handleSecondary = (tile: HomeTile) => {
    if (tile.id === 'tile-arsenal') {
      onSelectBlade('github');
    } else if (tile.id === 'tile-career') {
      onOpenSandbox('whatsapp-agent');
    } else if (tile.projectId) {
      onOpenProject(tile.projectId);
    } else {
      onSelectBlade('proyectos');
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-4 sm:gap-8 sm:px-8 sm:py-8 lg:px-12 lg:py-9">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-8">
        <div className="hairline-card flex flex-col justify-between rounded-2xl p-5 sm:p-8 lg:col-span-8 lg:p-9">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent sm:text-xs">
                  <Terminal className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>
                    ArlysOS · {introPulseDone ? active.tag : 'Sistema listo · Vista directa'}
                  </span>
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onReplayBoot}
                    className="hidden font-mono text-[11px] text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground sm:inline"
                  >
                    Ver intro ArlysOS
                  </button>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground sm:text-xs">
                    <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                    <span>Popayán, CO</span>
                  </span>
                </div>
              </div>

              <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground sm:mt-4 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                {active.title}
              </h1>
              <p className="mt-1.5 font-mono text-xs text-accent sm:mt-2 sm:text-base">
                {active.subtitle}
              </p>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:mt-3.5 sm:text-base lg:text-lg">
                {active.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
                {active.id === 'tile-about' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onSelectBlade('proyectos')}
                      className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98] sm:px-6 sm:py-3"
                    >
                      <FolderGit2 className="h-4 w-4" strokeWidth={1.5} />
                      <span>Ver proyectos</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>

                    <a
                      href={DEVELOPER_PROFILE.cvUrl}
                      download="CV_Arlys_Pertuz_FullStack.pdf"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:px-5 sm:py-3"
                    >
                      <Download className="h-4 w-4 text-accent" strokeWidth={1.5} />
                      <span>Descargar CV</span>
                    </a>

                    <button
                      type="button"
                      onClick={onOpenResume}
                      className="hidden items-center gap-1.5 px-2 py-2 font-mono text-xs text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground sm:inline-flex"
                    >
                      Ver resumen en línea
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => handlePrimary(active)}
                      className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-all duration-200 hover:opacity-90 active:scale-[0.98] sm:px-6 sm:py-3"
                    >
                      {active.sandboxId ? (
                        <Play className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                      )}
                      <span>{active.primaryLabel}</span>
                    </button>

                    {active.secondaryLabel === 'Descargar CV' ? (
                      <a
                        href={DEVELOPER_PROFILE.cvUrl}
                        download="CV_Arlys_Pertuz_FullStack.pdf"
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:px-5 sm:py-3"
                      >
                        <Download className="h-4 w-4 text-accent" strokeWidth={1.5} />
                        <span>Descargar CV</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSecondary(active)}
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted sm:px-5 sm:py-3"
                      >
                        <FolderGit2 className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                        <span>{active.secondaryLabel}</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-border pt-4 sm:mt-7 sm:flex sm:flex-wrap sm:gap-8 sm:pt-5">
              {active.metrics.map((m) => (
                <div key={m.label}>
                  <div className="font-mono text-lg font-semibold text-foreground sm:text-2xl">
                    <CountUp value={m.value} />
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="hairline-card hidden flex-col justify-between rounded-2xl p-6 lg:col-span-4 lg:flex">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-mono uppercase tracking-wider text-muted-foreground">
              <Cpu className="h-4 w-4 text-accent" strokeWidth={1.5} />
              <span>Núcleo Interactivo 3D</span>
            </span>
            <span className="font-mono text-xs text-accent">ACTIVO</span>
          </div>

          <div className="my-4 h-72 w-full">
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

      <section aria-label="Proyectos destacados con evidencia visual">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-accent">
              Lo que sé construir · Proyectos Destacados
            </div>
            <h2 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Evidencia visual y casos reales
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectBlade('proyectos')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted sm:text-sm"
          >
            <span>Ver los {PROJECTS.length} proyectos</span>
            <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <TiltCard key={project.id} className="h-full rounded-2xl" maxDegrees={4}>
              <div className="hairline-card flex h-full flex-col justify-between rounded-2xl p-4 sm:p-5">
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="block w-full text-left"
                  >
                    <ProjectVisualPreview kind={project.previewKind} compact />
                  </button>

                  <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-accent">{project.category}</span>
                    <span className="rounded border border-border bg-background px-2 py-0.5 text-muted-foreground">
                      /proyectos/{project.slug}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="mt-2 block text-left"
                  >
                    <h3 className="text-base font-semibold tracking-tight text-foreground hover:text-accent sm:text-lg">
                      {project.title.split('—')[0].trim()}
                    </h3>
                  </button>

                  <div className="mt-3 space-y-2 text-xs leading-relaxed">
                    <div className="rounded-lg border border-border bg-background/70 p-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                        Qué problema resuelve
                      </span>
                      <p className="mt-0.5 line-clamp-2 text-muted-foreground">
                        {project.problemSolved}
                      </p>
                    </div>
                    <div className="rounded-lg border border-border bg-background/70 p-2.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-foreground">
                        Qué parte hice yo
                      </span>
                      <p className="mt-0.5 line-clamp-2 text-muted-foreground">
                        {project.myContribution}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    <span>Abrir ficha</span>
                    <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                  </button>

                  {project.sandboxId && (
                    <button
                      type="button"
                      onClick={() => onOpenSandbox(project.sandboxId!)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                    >
                      <Play className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Probar demo</span>
                    </button>
                  )}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      <div>
        <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
          <span>ACCESO RÁPIDO DE CONSOLA</span>
          <span className="hidden sm:inline">Presiona [Enter] o clic para abrir</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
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
                  animate={{ scale: focused ? 1.02 : 1 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className={cn(
                    'relative flex h-full min-h-[126px] w-full flex-col justify-between rounded-2xl border p-4 text-left transition-colors duration-150 sm:min-h-[146px] sm:p-5',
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

                  <div className="mt-3 sm:mt-4">
                    <div className="font-mono text-[10px] text-muted-foreground sm:text-xs">
                      {tile.tag}
                    </div>
                    <div className="mt-1 line-clamp-2 text-xs font-semibold tracking-tight text-foreground sm:text-sm">
                      {tile.title}
                    </div>
                  </div>

                  {focused && (
                    <motion.span
                      layoutId="home-focus"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="mt-2 block h-0.5 w-full rounded-full bg-accent"
                    />
                  )}
                </motion.button>
              </TiltCard>
            );
          })}
        </div>
      </div>

      <section className="hairline-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-accent">
              Capacidades Técnicas
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Desarrollo Full Stack de extremo a extremo
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectBlade('sobre-mi')}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <span>Sobre mí</span>
            <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="rounded-xl border border-border bg-background/70 p-4 sm:p-5"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-accent">
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <h3 className="mt-3 text-sm font-semibold tracking-tight text-foreground sm:text-base">
                  {cap.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {cap.detail}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}