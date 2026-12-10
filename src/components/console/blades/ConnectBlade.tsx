import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, MapPin, Send } from 'lucide-react';
import { DEVELOPER_PROFILE } from '@/data/profile';
import { contactBriefSchema, type ContactBriefInput } from '@/lib/schemas';
import { cn } from '@/lib/utils';

const SCOPE_OPTIONS: Array<{ value: ContactBriefInput['scope']; label: string }> = [
  { value: 'arquitectura-saas', label: 'Desarrollo Full Stack Web' },
  { value: 'automatizacion-ia', label: 'Integración APIs & Bots' },
  { value: 'vision-artificial', label: 'Móvil / Visión & Rutas' },
  { value: 'consultoria-fullstack', label: 'Vacante Junior Remoto/Popayán' },
];

export function ConnectBlade({ onOpenResume }: { onOpenResume: () => void }) {
  const [form, setForm] = useState<ContactBriefInput>({
    name: '',
    email: '',
    scope: 'consultoria-fullstack',
    timeline: 'inmediato',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactBriefInput, string>>>({});
  const [brief, setBrief] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1600);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactBriefSchema.safeParse(form);
    if (!parsed.success) {
      const next: Partial<Record<keyof ContactBriefInput, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactBriefInput | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setBrief(null);
      return;
    }
    setErrors({});
    const data = parsed.data;
    setBrief(
      [
        `Brief Técnico — ${data.name} (${data.email})`,
        `Área: ${SCOPE_OPTIONS.find((s) => s.value === data.scope)?.label}`,
        `Detalle:\n${data.message}`,
      ].join('\n'),
    );
  };

  return (
    <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-6 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-10">
      <div className="hairline-card flex flex-col justify-between rounded-2xl p-7 sm:p-9 lg:col-span-5">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-accent">
            Tarjeta de Contacto · ArlysOS
          </div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {DEVELOPER_PROFILE.fullName}
          </h2>
          <p className="mt-1 font-mono text-sm text-muted-foreground">
            {DEVELOPER_PROFILE.role} · {DEVELOPER_PROFILE.handle}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-sm text-foreground">
            <MapPin className="h-4 w-4 text-accent" strokeWidth={1.5} />
            <span>{DEVELOPER_PROFILE.availability}</span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {DEVELOPER_PROFILE.subheadline}
          </p>
        </div>

        <div className="mt-7 space-y-3">
          <button
            type="button"
            onClick={() => void handleCopyEmail()}
            className="flex w-full items-center justify-between rounded-xl border border-border bg-background/70 px-4 py-3 font-mono text-xs text-foreground hover:border-accent/60 sm:text-sm"
          >
            <span className="flex items-center gap-2.5 truncate">
              <Mail className="h-4 w-4 text-accent" strokeWidth={1.5} />
              <span className="truncate">{DEVELOPER_PROFILE.email}</span>
            </span>
            {copiedEmail ? (
              <Check className="h-4 w-4 text-accent" strokeWidth={1.5} />
            ) : (
              <Copy className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
            )}
          </button>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <a
              href={DEVELOPER_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-sm font-medium text-foreground hover:border-accent/60"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
            </a>
            <a
              href={DEVELOPER_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-sm font-medium text-foreground hover:border-accent/60"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
            </a>
            <a
              href={DEVELOPER_PROFILE.cvUrl}
              download="CV_Arlys_Pertuz_FullStack.pdf"
              className="flex items-center justify-between rounded-xl border border-accent/50 bg-accent/10 px-3.5 py-2.5 text-sm font-medium text-foreground hover:bg-accent/15"
            >
              <span>PDF</span>
              <Download className="h-4 w-4 text-accent" strokeWidth={1.5} />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="flex items-center justify-between rounded-xl border border-border bg-background/70 px-3.5 py-2.5 text-sm font-medium text-foreground hover:border-accent/60"
            >
              <span>Ver CV</span>
              <FileText className="h-4 w-4 text-accent" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <div className="hairline-card rounded-2xl p-7 sm:p-9 lg:col-span-7">
        <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Enviar Invitación / Propuesta (Validación Zod)
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="console-name" className="block text-sm font-medium text-foreground">
                Nombre o empresa
              </label>
              <input
                id="console-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ej. Laura Gómez · Tech Lead"
                className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="console-email" className="block text-sm font-medium text-foreground">
                Correo electrónico
              </label>
              <input
                id="console-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="tu@empresa.com"
                className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {SCOPE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setForm({ ...form, scope: opt.value })}
                className={cn(
                  'rounded-xl border px-3 py-2.5 text-left text-xs transition-colors',
                  form.scope === opt.value
                    ? 'border-accent bg-accent/10 font-medium text-foreground'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div>
            <label htmlFor="console-msg" className="block text-sm font-medium text-foreground">
              Contexto técnico o vacante
            </label>
            <textarea
              id="console-msg"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Stack, proyecto, objetivo o posición remota/presencial..."
              className="mt-1.5 w-full rounded-xl border border-border bg-background p-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
            {errors.message && (
              <p className="mt-1 text-xs text-red-500" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Send className="h-4 w-4" strokeWidth={1.5} />
              <span>Generar Brief Técnico</span>
            </button>
          </div>
        </form>

        {brief && (
          <div
            role="status"
            className="mt-5 rounded-xl border border-accent/50 bg-accent/10 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-accent">
                Brief listo para enviar
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    await navigator.clipboard.writeText(brief);
                    setCopiedBrief(true);
                    window.setTimeout(() => setCopiedBrief(false), 1500);
                  }}
                  className="rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-xs"
                >
                  {copiedBrief ? 'Copiado' : 'Copiar'}
                </button>
                <a
                  href={`mailto:${DEVELOPER_PROFILE.email}?subject=${encodeURIComponent(
                    `Contacto Portafolio — ${form.name}`,
                  )}&body=${encodeURIComponent(brief)}`}
                  className="rounded-lg bg-accent px-3 py-1.5 font-mono text-xs font-medium text-accent-foreground"
                >
                  Abrir Email
                </a>
              </div>
            </div>
            <pre className="mt-2.5 whitespace-pre-wrap font-mono text-xs text-foreground/90">
              {brief}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
