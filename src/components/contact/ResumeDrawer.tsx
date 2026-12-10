import { useEffect } from 'react';
import { ArrowUpRight, Download, Printer, X } from 'lucide-react';
import { CAREER_TIMELINE } from '@/data/experience';
import { DEVELOPER_PROFILE } from '@/data/profile';

interface ResumeDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeDrawer({ open, onClose }: ResumeDrawerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const workEntry = CAREER_TIMELINE.find((e) => e.id === 'fantasias');
  const eduEntries = CAREER_TIMELINE.filter((e) => e.kind === 'formacion');

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Resumen Ejecutivo y CV"
    >
      <aside
        className="h-full w-full max-w-3xl overflow-y-auto border-l border-border bg-card p-6 text-foreground sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <div className="font-mono text-xs text-accent">HOJA DE VIDA · RESUMEN</div>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              {DEVELOPER_PROFILE.fullName}
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {DEVELOPER_PROFILE.role} · {DEVELOPER_PROFILE.location}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <a
              href={DEVELOPER_PROFILE.cvUrl}
              download="CV_Arlys_Pertuz_FullStack.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              <span>Descargar PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground hover:bg-muted"
            >
              <Printer className="h-4 w-4" strokeWidth={1.5} />
              <span>Imprimir</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground"
              aria-label="Cerrar CV"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed">
          <section>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Perfil Profesional
            </h3>
            <p className="mt-2 text-base text-foreground/90">{DEVELOPER_PROFILE.subheadline}</p>
            <p className="mt-2 font-mono text-xs text-accent">{DEVELOPER_PROFILE.availability}</p>
          </section>

          {workEntry && (
            <section>
              <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Experiencia Laboral en Software
              </h3>
              <div className="mt-3 rounded-xl border border-border bg-background/60 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-base font-semibold text-foreground">
                    {workEntry.title} — {workEntry.organization}
                  </span>
                  <span className="font-mono text-xs text-accent">{workEntry.period}</span>
                </div>
                <div className="mt-0.5 text-xs text-muted-foreground">{workEntry.role}</div>

                {workEntry.functions && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-foreground/90">
                    {workEntry.functions.map((fn) => (
                      <li key={fn}>{fn}</li>
                    ))}
                  </ul>
                )}

                {workEntry.achievements && (
                  <div className="mt-3 border-t border-border pt-3">
                    <span className="font-mono text-[11px] uppercase text-muted-foreground">
                      Logros:
                    </span>
                    <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                      {workEntry.achievements.map((ach) => (
                        <li key={ach}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          <section>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Formación Académica
            </h3>
            <div className="mt-3 space-y-3">
              {eduEntries.map((edu) => (
                <div key={edu.id} className="rounded-xl border border-border bg-background/60 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-foreground">{edu.title}</span>
                    <span className="font-mono text-xs text-accent">{edu.period}</span>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    {edu.organization} · {edu.status}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Conocimientos Técnicos Principales
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-xs">
              {[
                'React / Next.js',
                'Node.js / TypeScript',
                'Express / APIs REST',
                'Prisma / MySQL / PostgreSQL',
                'Git / GitHub',
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-border bg-muted/50 px-3 py-1.5 text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section className="border-t border-border pt-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Contacto y Repositorios
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-4 font-mono text-xs">
              <a
                href={`mailto:${DEVELOPER_PROFILE.email}`}
                className="inline-flex items-center gap-1 text-foreground underline decoration-border underline-offset-4"
              >
                <span>{DEVELOPER_PROFILE.email}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground underline decoration-border underline-offset-4"
              >
                <span>github.com/Joker8-h</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
              <a
                href={DEVELOPER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground underline decoration-border underline-offset-4"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
