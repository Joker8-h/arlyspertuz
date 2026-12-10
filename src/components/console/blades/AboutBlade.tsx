import {
  ArrowRight,
  Code2,
  Database,
  Download,
  FileText,
  Globe2,
  GraduationCap,
  Layers,
  MapPin,
  Server,
  ShieldCheck,
  User,
} from 'lucide-react';
import { TiltCard } from '@/components/console/TiltCard';
import { DEVELOPER_PROFILE } from '@/data/profile';
import type { ConsoleBladeId } from '@/hooks/useConsoleControls';

interface AboutBladeProps {
  onOpenResume: () => void;
  onSelectBlade: (blade: ConsoleBladeId) => void;
}

const CAPABILITIES = [
  {
    title: 'Interfaces en React & Next.js',
    description:
      'Construcción de vistas responsivas, componentes reutilizables en TypeScript + Tailwind CSS, manejo de formularios y estados de carga, vacío y error.',
    icon: Code2,
  },
  {
    title: 'APIs REST con Node.js & Express',
    description:
      'Diseño de rutas limpias, autenticación JWT, middlewares de validación con Zod e integración con servicios externos.',
    icon: Server,
  },
  {
    title: 'Bases de Datos con Prisma & SQL',
    description:
      'Modelado relacional en MySQL y PostgreSQL, migraciones, relaciones entre tablas y consultas tipadas usando Prisma ORM.',
    icon: Database,
  },
  {
    title: 'Pruebas E2E & Contenedores Docker',
    description:
      'Verificación de flujos de usuario con Playwright y Cypress y empaquetado de servicios en Docker para entornos consistentes.',
    icon: ShieldCheck,
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Requerimientos y Modelo SQL/Prisma',
    detail: 'Entiendo la necesidad del negocio, defino las entidades y diseño el esquema de datos.',
  },
  {
    step: '02',
    title: 'API REST y Validación',
    detail: 'Construyo endpoints ordenados en Express/Node.js con contratos tipados y validación de entrada.',
  },
  {
    step: '03',
    title: 'Interfaz Responsiva y Estados',
    detail: 'Desarrollo pantallas claras en React/Next.js cuidando la experiencia en escritorio y móvil.',
  },
  {
    step: '04',
    title: 'Pruebas E2E y Entrega',
    detail: 'Valido flujos clave con Playwright/Cypress y organizo el repositorio listo para producción.',
  },
];

export function AboutBlade({ onOpenResume, onSelectBlade }: AboutBladeProps) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="hairline-card flex flex-col justify-between rounded-2xl p-7 sm:p-9 lg:col-span-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 font-mono text-xs font-medium text-accent">
              <User className="h-4 w-4" strokeWidth={1.5} />
              <span>SOBRE MÍ · PERFIL PROFESIONAL</span>
            </div>

            <h1 className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {DEVELOPER_PROFILE.fullName}
            </h1>
            <p className="mt-2 font-mono text-sm text-accent">
              {DEVELOPER_PROFILE.role} · {DEVELOPER_PROFILE.location}
            </p>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                Soy desarrollador de software Full Stack Junior colombiano. Me formé como Tecnólogo
                en Análisis y Desarrollo de Software en el SENA Regional Cauca y completé 6 meses
                de experiencia práctica en Fantasías y su empresa asociada Trend construyendo
                aplicaciones web empresariales, interfaces, APIs REST y bases de datos.
              </p>
              <p>
                Actualmente curso Ingeniería de Sistemas en la UNAD en modalidad a distancia, lo que
                me permite trabajar a tiempo completo de forma remota o presencial en Popayán mientras
                sigo profundizando en arquitectura web, pruebas automatizadas y proyectos reales.
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border pt-6">
            <a
              href={DEVELOPER_PROFILE.cvUrl}
              download="CV_Arlys_Pertuz_FullStack.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span>Descargar CV (PDF)</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <FileText className="h-4 w-4 text-accent" strokeWidth={1.5} />
              <span>Ver resumen CV</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectBlade('proyectos')}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span>Ver Proyectos</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <aside className="hairline-card flex flex-col justify-between rounded-2xl p-7 sm:p-9 lg:col-span-4">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-accent">
              Ficha Rápida para Reclutadores
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-border bg-background/70 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <MapPin className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>Disponibilidad</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-foreground">
                  {DEVELOPER_PROFILE.availability}
                </div>
                <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                  Zona horaria {DEVELOPER_PROFILE.timezone}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background/70 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <GraduationCap className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>Formación Académica</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-foreground">
                  SENA ADSO (Finalizado 2026)
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  UNAD — Ingeniería de Sistemas (En curso)
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background/70 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <Globe2 className="h-4 w-4 text-accent" strokeWidth={1.5} />
                  <span>Idiomas</span>
                </div>
                <div className="mt-1 text-sm font-semibold text-foreground">Español nativo</div>
                <div className="mt-0.5 text-xs text-muted-foreground">
                  Inglés técnico para documentación y código
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectBlade('conectar')}
            className="mt-6 flex w-full items-center justify-between rounded-xl border border-accent/50 bg-accent/10 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent/15"
          >
            <span>Enviar invitación o vacante</span>
            <ArrowRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
          </button>
        </aside>
      </div>

      <div>
        <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
          <Layers className="h-4 w-4" strokeWidth={1.5} />
          <span>Qué puedo construir para tu equipo</span>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <TiltCard key={cap.title} className="rounded-2xl" maxDegrees={5}>
                <div className="hairline-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <h2 className="mt-4 text-base font-semibold tracking-tight text-foreground">
                      {cap.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {cap.description}
                    </p>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>

      <div className="hairline-card rounded-2xl p-7 sm:p-8">
        <div className="font-mono text-xs uppercase tracking-wider text-accent">
          Cómo trabajo un proyecto de principio a fin
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-border bg-background/70 p-5"
            >
              <div className="font-mono text-sm font-semibold text-accent">{item.step}</div>
              <div className="mt-2 text-base font-semibold tracking-tight text-foreground">
                {item.title}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
