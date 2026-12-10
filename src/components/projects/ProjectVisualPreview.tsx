import {
  Activity,
  Bot,
  CalendarCheck,
  Car,
  CreditCard,
  Layers,
  MapPin,
  MessageSquare,
  ScanLine,
  ShieldCheck,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import type { ProjectPreviewKind } from '@/data/projects';
import { cn } from '@/lib/utils';

interface ProjectVisualPreviewProps {
  kind: ProjectPreviewKind;
  compact?: boolean;
  className?: string;
}

export function ProjectVisualPreview({
  kind,
  compact = false,
  className,
}: ProjectVisualPreviewProps) {
  const heightCls = compact ? 'h-36 sm:h-40' : 'h-48 sm:h-52';

  if (kind === 'domiflex') {
    return (
      <div
        className={cn(
          'relative w-full overflow-hidden rounded-xl border border-border bg-background bg-engineering-grid p-3.5 text-left',
          heightCls,
          className,
        )}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded border border-border bg-card px-2 py-0.5 text-foreground">
            <MapPin className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>OSRM Colombia · MLD</span>
          </span>
          <span className="inline-flex items-center gap-1 text-accent">
            <Smartphone className="h-3 w-3" strokeWidth={1.5} />
            <span>Web + Android</span>
          </span>
        </div>

        <svg viewBox="0 0 260 95" className="mt-1 h-[62%] w-full">
          <path
            d="M 28 70 C 75 68, 92 24, 142 36 C 178 44, 195 18, 228 24"
            fill="none"
            stroke="var(--signal-accent)"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />
          <circle cx="28" cy="70" r="9" fill="var(--signal-accent)" />
          <text x="28" y="73.5" textAnchor="middle" fill="var(--signal-accent-fg)" fontSize="9" fontWeight="700">
            1
          </text>

          <circle cx="142" cy="36" r="9" fill="var(--bg-card)" stroke="var(--signal-accent)" strokeWidth="2" />
          <text x="142" y="39.5" textAnchor="middle" fill="var(--text-foreground)" fontSize="9" fontWeight="700">
            2
          </text>

          <circle cx="228" cy="24" r="9" fill="var(--bg-card)" stroke="var(--signal-accent)" strokeWidth="2" />
          <text x="228" y="27.5" textAnchor="middle" fill="var(--text-foreground)" fontSize="9" fontWeight="700">
            3
          </text>
        </svg>

        <div className="flex items-center justify-between rounded-lg border border-border bg-card/95 px-2.5 py-1.5 font-mono text-[10px]">
          <span className="font-semibold text-foreground">Pedido #DF-204 · En camino</span>
          <span className="text-accent">4.2 km · 11 min</span>
        </div>
      </div>
    );
  }

  if (kind === 'trend') {
    return (
      <div
        className={cn(
          'relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background p-3.5 text-left',
          heightCls,
          className,
        )}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded border border-border bg-card px-2 py-0.5 text-foreground">
            <MessageSquare className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>WhatsApp Cloud API</span>
          </span>
          <span className="rounded bg-accent/10 px-2 py-0.5 text-accent">Multi-Tenant</span>
        </div>

        <div className="my-1.5 space-y-1.5">
          <div className="ml-auto max-w-[82%] rounded-lg border border-accent/35 bg-accent/10 px-2.5 py-1.5 text-[11px] text-foreground">
            Hola, quiero reservar para mañana 10:00 AM
          </div>
          <div className="mr-auto flex max-w-[88%] items-center justify-between gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={1.5} />
              <span className="truncate">Cita #TR-408 confirmada</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[9px] text-accent">
              <CreditCard className="h-2.5 w-2.5" strokeWidth={1.5} />
              Wompi
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span>Panel Next.js + PostgreSQL</span>
          <span className="text-accent">Fantasías / Trend</span>
        </div>
      </div>
    );
  }

  if (kind === 'plates') {
    return (
      <div
        className={cn(
          'relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-[#1E2430] p-3.5 text-left',
          heightCls,
          className,
        )}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-[#CBD5E1]">
          <span className="inline-flex items-center gap-1.5">
            <ScanLine className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>CAM_01 · YOLOv11 + OpenCV</span>
          </span>
          <span className="rounded border border-accent/50 bg-accent/15 px-1.5 py-0.5 text-accent">
            96% conf.
          </span>
        </div>

        <div className="relative mx-auto my-1 flex h-[56%] w-[84%] items-center justify-center rounded-lg border border-dashed border-accent/80 bg-accent/5">
          <Car className="h-10 w-10 text-[#E2E8F0]/80" strokeWidth={1.3} />
          <div className="absolute -top-2 left-2 rounded bg-accent px-1.5 py-0.5 font-mono text-[9px] font-semibold text-accent-foreground">
            Vehículo · ROI
          </div>
          <div className="absolute -bottom-2 right-2 rounded border border-accent bg-[#262D3B] px-2 py-0.5 font-mono text-[11px] font-semibold tracking-widest text-accent">
            KLM-492
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#CBD5E1]">
          <span>WebRTC -&gt; Filtro OpenCV -&gt; OCR</span>
          <span className="text-accent">Docker API</span>
        </div>
      </div>
    );
  }

  if (kind === 'nyvora') {
    return (
      <div
        className={cn(
          'relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background p-3.5 text-left',
          heightCls,
          className,
        )}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1 text-foreground">
            <Layers className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>Nexora ERP · Next.js 15 + NestJS</span>
          </span>
          <span className="text-accent">Nova AI</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['CRM', 'Ventas', 'Stock'].map((mod, idx) => (
            <div key={mod} className="rounded-lg border border-border bg-card p-2">
              <div className="font-mono text-[10px] text-muted-foreground">{mod}</div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: `${85 - idx * 18}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
          <span>PostgreSQL + Prisma ORM</span>
          <span className="text-accent">Monorepo TS</span>
        </div>
      </div>
    );
  }

  if (kind === 'bot') {
    return (
      <div
        className={cn(
          'relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background p-3.5 text-left',
          heightCls,
          className,
        )}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1 text-foreground">
            <Bot className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>Node.js · Express · Docker</span>
          </span>
          <span className="text-accent">Webhook OK</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-border bg-card p-2.5">
            <div className="font-mono text-[10px] text-accent">BOT-WHATSAPP</div>
            <div className="mt-1 text-[11px] text-muted-foreground">Respuestas & Colas</div>
          </div>
          <div className="rounded-lg border border-border bg-card p-2.5">
            <div className="font-mono text-[10px] text-accent">Fitzone Gimnasio</div>
            <div className="mt-1 text-[11px] text-muted-foreground">Socios & Cuotas</div>
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span>API REST + Panel React</span>
          <span className="text-accent">SQLite / Compose</span>
        </div>
      </div>
    );
  }

  if (kind === 'quantbot') {
    return (
      <div
        className={cn(
          'relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background p-3.5 text-left',
          heightCls,
          className,
        )}
        aria-hidden="true"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1 text-foreground">
            <TrendingUp className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>Backtesting · Walk-Forward</span>
          </span>
          <span className="text-accent">Pytest OK</span>
        </div>
        <svg viewBox="0 0 240 60" className="h-[52%] w-full">
          <polyline
            fill="none"
            stroke="var(--signal-accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="6,48 36,42 62,46 95,28 130,33 168,18 202,21 234,8"
          />
        </svg>
        <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
          <span>Monte Carlo & Riesgo</span>
          <span className="text-accent">Python + Docker</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background p-3.5 text-left',
        heightCls,
        className,
      )}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
        <span className="inline-flex items-center gap-1 text-foreground">
          <ShieldCheck className="h-3 w-3 text-accent" strokeWidth={1.5} />
          <span>Comercio, Hoteles & Polla Web</span>
        </span>
        <span className="text-accent">E2E Playwright</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-border bg-card p-2">
          <div className="flex items-center gap-1 font-mono text-[10px] text-foreground">
            <Activity className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>Hotel Aramí</span>
          </div>
          <div className="mt-1 text-[10px] text-muted-foreground">Reservas & Gestión</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-2">
          <div className="font-mono text-[10px] text-foreground">Polla Mundialista</div>
          <div className="mt-1 text-[10px] text-muted-foreground">Next.js + Prisma</div>
        </div>
      </div>
      <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
        <span>Fantasías · CT Store</span>
        <span className="text-accent">PostgreSQL / APIs</span>
      </div>
    </div>
  );
}
