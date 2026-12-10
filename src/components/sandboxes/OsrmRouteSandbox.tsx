import { useMemo, useState } from 'react';
import { Check, MapPin, Navigation, Plus, RotateCcw } from 'lucide-react';
import { usePalette } from '@/hooks/usePalette';
import { cn, playTactileClick } from '@/lib/utils';

interface Waypoint {
  id: string;
  name: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  fixed?: boolean;
}

const WAYPOINTS: Waypoint[] = [
  { id: 'hub', name: 'Hub Centro Popayán', lat: 2.4448, lng: -76.6147, x: 16, y: 52, fixed: true },
  { id: 'norte', name: 'Campanario Norte', lat: 2.4591, lng: -76.5982, x: 46, y: 20 },
  { id: 'unicauca', name: 'Sector Tulcán', lat: 2.4465, lng: -76.6012, x: 40, y: 58 },
  { id: 'terminal', name: 'Terminal / Terraplaza', lat: 2.4782, lng: -76.5844, x: 76, y: 24 },
  { id: 'sur', name: 'Zona Industrial Sur', lat: 2.4312, lng: -76.6251, x: 64, y: 80 },
  { id: 'occidente', name: 'Variante Occidente', lat: 2.4518, lng: -76.6345, x: 84, y: 54 },
];

function distanceKm(a: Waypoint, b: Waypoint): number {
  const dx = (a.lng - b.lng) * 111.1;
  const dy = (a.lat - b.lat) * 110.6;
  return Math.sqrt(dx * dx + dy * dy);
}

export function OsrmRouteSandbox({ soundEnabled }: { soundEnabled: boolean }) {
  const { accentHex } = usePalette();
  const [activeIds, setActiveIds] = useState<string[]>(['hub', 'norte', 'terminal', 'sur']);

  const toggleWaypoint = (wp: Waypoint) => {
    if (wp.fixed) return;
    playTactileClick(soundEnabled, 700);
    setActiveIds((prev) =>
      prev.includes(wp.id) ? prev.filter((id) => id !== wp.id) : [...prev, wp.id],
    );
  };

  const orderedRoute = useMemo(() => {
    const selected = WAYPOINTS.filter((w) => activeIds.includes(w.id));
    if (selected.length <= 1) return selected;
    const remaining = selected.slice(1);
    const route: Waypoint[] = [selected[0]];
    while (remaining.length > 0) {
      const current = route[route.length - 1];
      let bestIdx = 0;
      let bestDist = Infinity;
      remaining.forEach((candidate, idx) => {
        const d = distanceKm(current, candidate);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });
      route.push(remaining.splice(bestIdx, 1)[0]);
    }
    return route;
  }, [activeIds]);

  const totalKm = useMemo(() => {
    let km = 0;
    for (let i = 0; i < orderedRoute.length - 1; i++) {
      km += distanceKm(orderedRoute[i], orderedRoute[i + 1]) * 1.28;
    }
    return km;
  }, [orderedRoute]);

  const etaMin = Math.max(orderedRoute.length > 1 ? 4 : 0, Math.round(totalKm * 2.4));
  const coordsQuery = orderedRoute.map((w) => `${w.lng.toFixed(4)},${w.lat.toFixed(4)}`).join(';');

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs text-muted-foreground">
            Toca un marcador numerado o la lista de paradas para recalcular la ruta.
          </div>
          <button
            type="button"
            onClick={() => {
              playTactileClick(soundEnabled, 600);
              setActiveIds(['hub', 'norte', 'terminal', 'sur']);
            }}
            className="inline-flex items-center gap-1 rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
            <span>Reset paradas</span>
          </button>
        </div>

        <div className="relative h-60 w-full overflow-hidden rounded-lg border border-border bg-background bg-engineering-grid sm:h-68">
          <div className="pointer-events-none absolute top-2.5 left-3 font-mono text-[10px] text-muted-foreground">
            POPAYÁN · GRAFO OSRM MLD
          </div>

          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {orderedRoute.map((wp, idx) => {
              const next = orderedRoute[idx + 1];
              if (!next) return null;
              return (
                <line
                  key={`${wp.id}-${next.id}`}
                  x1={wp.x}
                  y1={wp.y}
                  x2={next.x}
                  y2={next.y}
                  stroke={accentHex}
                  strokeWidth={0.9}
                  strokeDasharray="2 1.2"
                />
              );
            })}
          </svg>

          {WAYPOINTS.map((wp) => {
            const orderIdx = orderedRoute.findIndex((r) => r.id === wp.id);
            const active = orderIdx !== -1;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => toggleWaypoint(wp)}
                style={{ left: `${wp.x}%`, top: `${wp.y}%` }}
                aria-label={`${wp.name}${active ? ` (parada #${orderIdx + 1})` : ' (disponible)'}`}
                title={wp.name}
                className={cn(
                  'absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-xs font-semibold transition-all duration-200 active:scale-[0.95]',
                  active
                    ? 'z-10 border-accent bg-accent text-accent-foreground'
                    : 'border-border bg-card text-muted-foreground hover:border-accent/60 hover:text-foreground',
                )}
              >
                {active ? orderIdx + 1 : '+'}
              </button>
            );
          })}
        </div>

        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Paradas disponibles ({orderedRoute.length} activas)
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {WAYPOINTS.map((wp) => {
              const orderIdx = orderedRoute.findIndex((r) => r.id === wp.id);
              const active = orderIdx !== -1;
              return (
                <button
                  key={wp.id}
                  type="button"
                  onClick={() => toggleWaypoint(wp)}
                  disabled={wp.fixed}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors',
                    active
                      ? 'border-accent/60 bg-accent/10 text-foreground'
                      : 'border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground',
                    wp.fixed && 'cursor-default',
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      className={cn(
                        'inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold',
                        active
                          ? 'bg-accent text-accent-foreground'
                          : 'border border-border bg-background text-muted-foreground',
                      )}
                    >
                      {active ? orderIdx + 1 : <Plus className="h-3 w-3" strokeWidth={1.5} />}
                    </span>
                    <span className="truncate font-medium">{wp.name}</span>
                  </span>

                  <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted-foreground">
                    {wp.fixed ? (
                      <>
                        <MapPin className="h-3 w-3 text-accent" strokeWidth={1.5} />
                        <span>Origen</span>
                      </>
                    ) : active ? (
                      <>
                        <Check className="h-3 w-3 text-accent" strokeWidth={1.5} />
                        <span>En ruta</span>
                      </>
                    ) : (
                      <span>Añadir</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between space-y-4 lg:col-span-5">
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-border bg-muted/40 p-3">
            <div className="font-mono text-[10px] uppercase text-muted-foreground">Paradas</div>
            <div className="mt-1 font-mono text-lg font-semibold text-foreground">
              {orderedRoute.length}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-muted/40 p-3">
            <div className="font-mono text-[10px] uppercase text-muted-foreground">Distancia</div>
            <div className="mt-1 font-mono text-lg font-semibold text-accent">
              {totalKm.toFixed(1)} km
            </div>
          </div>
          <div className="rounded-lg border border-border bg-muted/40 p-3">
            <div className="font-mono text-[10px] uppercase text-muted-foreground">ETA Est.</div>
            <div className="mt-1 font-mono text-lg font-semibold text-foreground">{etaMin} min</div>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-background p-3.5 font-mono text-[11px]">
          <div className="mb-2 flex items-center gap-1.5 text-accent">
            <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>GET /route/v1/driving (MLD)</span>
          </div>
          <div className="break-all text-muted-foreground">
            {`/route/v1/driving/${coordsQuery}?overview=false&steps=true`}
          </div>
          <pre className="mt-3 overflow-x-auto border-t border-border pt-2.5 text-[11px] text-foreground/90">
{JSON.stringify(
  {
    code: 'Ok',
    algorithm: 'MLD (car.lua)',
    repo: 'Joker8-h/domiflex-osrm',
    distance_meters: Math.round(totalKm * 1000),
    duration_seconds: etaMin * 60,
    waypoints: orderedRoute.map((w) => w.name),
  },
  null,
  2,
)}
          </pre>
        </div>
      </div>
    </div>
  );
}