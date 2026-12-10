import { useState, type FormEvent } from 'react';
import { Send, ShieldCheck } from 'lucide-react';
import { playTactileClick } from '@/lib/utils';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

const PRESET_PROMPTS = [
  'Quiero agendar cita mañana a las 10:00',
  'Generar link de pago Wompi',
  'Consultar disponibilidad del servicio',
];

export function WhatsappAgentSandbox({ soundEnabled }: { soundEnabled: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: 'Hola, esta es una simulación del flujo conversacional de BOT-WHATSAPP / TREND. Prueba enviando una solicitud de agenda o pago.',
    },
  ]);
  const [input, setInput] = useState('');
  const [trace, setTrace] = useState<Record<string, unknown>>({
    repo: 'Joker8-h/BOT-WHATSAPP',
    channel: 'whatsapp_webhook',
    status: 'IDLE',
  });

  const processUserPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    playTactileClick(soundEnabled, 720);

    const lower = clean.toLowerCase();
    let reply =
      'Mensaje recibido. Puedo responder sobre horarios disponibles, agendar una cita o generar un enlace de pago de ejemplo.';
    let nextTrace: Record<string, unknown> = {
      intent: 'general_inquiry',
      worker: 'message_router',
      status: 'PROCESSED',
    };

    if (lower.includes('cita') || lower.includes('agend') || lower.includes('10:00')) {
      reply =
        'Horario verificado: Mañana 10:00 AM disponible. Reserva de prueba #TR-4082 confirmada en el flujo de agenda.';
      nextTrace = {
        intent: 'book_appointment',
        appointment_id: 'TR-4082',
        calendar_sync: 'OK',
      };
    } else if (lower.includes('pago') || lower.includes('wompi') || lower.includes('pagar')) {
      reply =
        'Enlace Wompi de ejemplo generado por $120.000 COP. El webhook actualizaría el estado del pedido al confirmarse.';
      nextTrace = {
        intent: 'create_wompi_checkout',
        amount_cents: 12000000,
        currency: 'COP',
        webhook_signature: 'HMAC-SHA256 verified',
      };
    } else if (lower.includes('disponib') || lower.includes('horario')) {
      reply =
        'Horarios libres de ejemplo hoy: 14:30, 16:00 y 17:15 (UTC-5).';
      nextTrace = {
        intent: 'query_availability',
        slots_found: ['14:30', '16:00', '17:15'],
      };
    }

    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, sender: 'user', text: clean },
      { id: `${Date.now()}-b`, sender: 'bot', text: reply },
    ]);
    setTrace(nextTrace);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    processUserPrompt(input);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="flex flex-col justify-between rounded-lg border border-border bg-background lg:col-span-7">
        <div className="border-b border-border px-4 py-2.5 text-xs font-medium text-foreground">
          Simulación Flujo WhatsApp (Datos de ejemplo)
        </div>

        <div className="h-56 space-y-2.5 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={
                msg.sender === 'user'
                  ? 'ml-auto max-w-[85%] rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-xs text-foreground'
                  : 'mr-auto max-w-[85%] rounded-lg border border-border bg-card px-3 py-2 text-xs leading-relaxed text-muted-foreground'
              }
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="border-t border-border p-3">
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {PRESET_PROMPTS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => processUserPrompt(preset)}
                className="rounded border border-border bg-card px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
              >
                {preset}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe un mensaje de prueba (ej. agendar cita o pagar Wompi)..."
              aria-label="Mensaje para simulador WhatsApp"
              className="h-9 w-full rounded-md border border-border bg-card px-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-accent px-3 text-xs font-medium text-accent-foreground hover:opacity-90"
            >
              <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Enviar</span>
            </button>
          </form>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-border bg-background p-4 font-mono text-xs lg:col-span-5">
        <div>
          <div className="flex items-center gap-2 text-accent">
            <ShieldCheck className="h-4 w-4" strokeWidth={1.5} />
            <span>Inspector de Payload JSON</span>
          </div>
          <pre className="mt-3 overflow-x-auto text-[11px] leading-relaxed text-foreground/90">
            {JSON.stringify(trace, null, 2)}
          </pre>
        </div>

        <div className="mt-4 border-t border-border pt-3 text-[11px] text-muted-foreground">
          Simulación local inspirada en el manejo de webhooks y respuestas automáticas.
        </div>
      </div>
    </div>
  );
}
