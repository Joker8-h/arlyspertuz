import { useState } from 'react';
import { Activity, Cpu, Network } from 'lucide-react';
import { ARCHITECTURE_TOPOLOGIES, type ArchitectureTopology } from '@/data/projects';
import { usePalette } from '@/hooks/usePalette';
import { cn, playTactileClick } from '@/lib/utils';

interface ArchitectureTopologyCardProps {
  soundEnabled: boolean;
}

export function ArchitectureTopologyCard({ soundEnabled }: ArchitectureTopologyCardProps) {
  const { accentHex } = usePalette();
  const [topologyId, setTopologyId] = useState<ArchitectureTopology['id']>('trend');
  const topology =
    ARCHITECTURE_TOPOLOGIES.find((item) => item.id === topologyId) ?? ARCHITECTURE_TOPOLOGIES[0];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(topology.nodes[1]?.id ?? topology.nodes[0].id);

  const selectedNode =
    topology.nodes.find((n) => n.id === selectedNodeId) ?? topology.nodes[0];

  const handleSelectTopology = (id: ArchitectureTopology['id']) => {
    playTactileClick(soundEnabled, 650);
    setTopologyId(id);
    const nextTopo = ARCHITECTURE_TOPOLOGIES.find((t) => t.id === id);
    if (nextTopo) {
      setSelectedNodeId(nextTopo.nodes[1]?.id ?? nextTopo.nodes[0].id);
    }
  };

  return (
    <div className="hairline-card flex h-full flex-col justify-between rounded-xl p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Network className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>Diagrama de Arquitectura</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ARCHITECTURE_TOPOLOGIES.map((topo) => (
              <button
                key={topo.id}
                type="button"
                onClick={() => handleSelectTopology(topo.id)}
                className={cn(
                  'rounded-md border px-2.5 py-1 text-xs font-medium transition-all duration-200 active:scale-[0.98]',
                  topologyId === topo.id
                    ? 'border-accent/60 bg-accent/10 text-foreground'
                    : 'border-border bg-transparent text-muted-foreground hover:text-foreground',
                )}
              >
                {topo.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-2 text-sm text-muted-foreground">{topology.caption}</p>

        <div className="relative mt-5 h-60 w-full overflow-hidden rounded-lg border border-border bg-background/60">
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {topology.edges.map((edge) => {
              const from = topology.nodes.find((n) => n.id === edge.from);
              const to = topology.nodes.find((n) => n.id === edge.to);
              if (!from || !to) return null;
              const active = selectedNode.id === from.id || selectedNode.id === to.id;
              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={active ? accentHex : 'currentColor'}
                  strokeOpacity={active ? 0.8 : 0.2}
                  strokeWidth={active ? 0.65 : 0.4}
                  strokeDasharray={active ? '1.8 1.2' : undefined}
                />
              );
            })}
          </svg>

          {topology.nodes.map((node) => {
            const isSelected = node.id === selectedNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => {
                  playTactileClick(soundEnabled, 720);
                  setSelectedNodeId(node.id);
                }}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className={cn(
                  'absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1.5 text-left transition-all duration-200 active:scale-[0.98]',
                  isSelected
                    ? 'z-10 border-accent bg-card text-foreground'
                    : 'border-border bg-card/90 text-muted-foreground hover:border-foreground/40 hover:text-foreground',
                )}
              >
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-medium">
                  <span
                    className={cn(
                      'h-1.5 w-1.5 rounded-full',
                      isSelected ? 'bg-accent' : 'bg-muted-foreground',
                    )}
                  />
                  <span className="whitespace-nowrap">{node.label}</span>
                </div>
                <div className="hidden font-mono text-[10px] text-muted-foreground sm:block">
                  {node.sublabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-border bg-muted/35 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span className="font-mono text-xs font-semibold text-foreground">
              {selectedNode.label}
            </span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <Activity className="h-3 w-3 text-accent" strokeWidth={1.5} />
            <span>{selectedNode.protocol}</span>
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{selectedNode.role}</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {selectedNode.tech.map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-foreground/85"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
