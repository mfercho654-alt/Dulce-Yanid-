import {Check, Copy, MessageCircle, Minus, Plus} from 'lucide-react';
import {type MouseEvent, useMemo, useState} from 'react';
import {EVENT_CONFIG, NUMERO_WHATSAPP_DULCE_YANID} from '../config/event';
import {Reveal} from './Reveal';

type AttendanceStatus = 'yes' | 'no';

export function RsvpForm() {
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<AttendanceStatus>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const trimmedName = guestName.trim();
  const isPlaceholderNumber =
    NUMERO_WHATSAPP_DULCE_YANID === 'NUMERO_WHATSAPP_DULCE_YANID' ||
    NUMERO_WHATSAPP_DULCE_YANID.trim().length < 7;

  const formattedMessage = useMemo(() => {
    const displayName = trimmedName || '[Tu nombre]';
    const base =
      attendance === 'yes'
        ? `Hola ${EVENT_CONFIG.honoreeName}, confirmo mi asistencia para el ${EVENT_CONFIG.dateShort.toLowerCase()} a las ${EVENT_CONFIG.timeLabel}. Nombre: ${displayName} | Personas: ${guestCount}`
        : `Hola ${EVENT_CONFIG.honoreeName}, lamentablemente no podré asistir el ${EVENT_CONFIG.dateShort.toLowerCase()} a las ${EVENT_CONFIG.timeLabel}. Nombre: ${displayName}`;

    const cleanNote = note.trim();
    return cleanNote ? `${base} | Mensaje: ${cleanNote}` : base;
  }, [attendance, guestCount, note, trimmedName]);

  const whatsappUrl = useMemo(() => {
    const digitsOnly = isPlaceholderNumber
      ? 'NUMERO_WHATSAPP_DULCE_YANID'
      : NUMERO_WHATSAPP_DULCE_YANID.replace(/\D/g, '');
    return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(formattedMessage)}`;
  }, [formattedMessage, isPlaceholderNumber]);

  const handleConfirmClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedName) {
      event.preventDefault();
      setError('Por favor escribe tu nombre para continuar con la confirmación.');
      const input = document.getElementById('rsvp-name');
      input?.focus();
      return;
    }
    setError(null);
  };

  const handleCopyMessage = async () => {
    if (!trimmedName) {
      setError('Escribe tu nombre primero para copiar tu mensaje personalizado.');
      return;
    }
    setError(null);
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section id="confirmar" className="scroll-mt-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-medium tracking-[0.26em] text-[#826731] uppercase">
          Confirmación · RSVP
        </p>
        <h2 className="font-display mt-3 text-4xl font-normal text-[#3A322C] sm:text-5xl">
          Confirma tu asistencia
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed font-light text-[#6B5F55]">
          Completa tus datos y envía tu confirmación directamente por WhatsApp para reservar tu lugar.
        </p>
        <div
          aria-hidden="true"
          className="mx-auto mt-5 h-px w-16 bg-[#C5A869]/70"
        />
      </Reveal>

      <Reveal delayMs={100} className="mx-auto mt-10 max-w-xl">
        <div className="rounded-[1.75rem] bg-[#FBF8F3] p-7 shadow-[0_18px_52px_-24px_rgba(58,50,44,0.2)] sm:p-10">
          <div className="space-y-6">
            {/* Guest Name */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-[11px] font-semibold tracking-[0.2em] text-[#6B5F55] uppercase"
              >
                Nombre completo
              </label>
              <input
                id="rsvp-name"
                type="text"
                autoComplete="name"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Ej. Sofía Morales"
                className="mt-2.5 min-h-[48px] w-full rounded-xl border border-[#DDD2C1] bg-[#F5EFE6]/55 px-4 text-[15px] text-[#3A322C] placeholder:text-[#9A8D80] transition-colors focus:border-[#B89B5E] focus:bg-[#FBF8F3] focus:outline-none"
              />
              {error && (
                <p role="alert" className="mt-2 text-xs font-medium text-[#8C3B2B]">
                  {error}
                </p>
              )}
            </div>

            {/* Attendance Toggle */}
            <div>
              <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#6B5F55] uppercase">
                ¿Nos acompañas?
              </span>
              <div
                role="group"
                aria-label="Confirmación de asistencia"
                className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#EDE3D5]/75 p-1.5"
              >
                <button
                  type="button"
                  onClick={() => setAttendance('yes')}
                  aria-pressed={attendance === 'yes'}
                  className={`min-h-[46px] rounded-lg px-3 text-xs font-medium tracking-[0.08em] uppercase transition-[background-color,color,box-shadow] duration-200 whitespace-nowrap ${
                    attendance === 'yes'
                      ? 'bg-[#3A322C] text-[#FBF8F3] shadow-sm'
                      : 'text-[#6B5F55] hover:text-[#3A322C]'
                  }`}
                >
                  Sí, asistiré
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('no')}
                  aria-pressed={attendance === 'no'}
                  className={`min-h-[46px] rounded-lg px-3 text-xs font-medium tracking-[0.08em] uppercase transition-[background-color,color,box-shadow] duration-200 whitespace-nowrap ${
                    attendance === 'no'
                      ? 'bg-[#3A322C] text-[#FBF8F3] shadow-sm'
                      : 'text-[#6B5F55] hover:text-[#3A322C]'
                  }`}
                >
                  No podré asistir
                </button>
              </div>
            </div>

            {/* Number of Guests (visible when attending) */}
            {attendance === 'yes' && (
              <div>
                <span className="block text-[11px] font-semibold tracking-[0.2em] text-[#6B5F55] uppercase">
                  Número de personas
                </span>
                <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#DDD2C1] bg-[#F5EFE6]/55 px-3 py-2">
                  <button
                    type="button"
                    onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
                    disabled={guestCount <= 1}
                    aria-label="Disminuir número de personas"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-[#3A322C] transition-colors hover:bg-[#EDE3D5] disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div className="text-center">
                    <span className="font-display text-3xl font-medium text-[#3A322C] tabular-nums">
                      {guestCount}
                    </span>
                    <span className="ml-2 text-xs font-light text-[#6B5F55]">
                      {guestCount === 1 ? 'persona' : 'personas'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setGuestCount((prev) => Math.min(10, prev + 1))}
                    disabled={guestCount >= 10}
                    aria-label="Aumentar número de personas"
                    className="flex h-11 w-11 items-center justify-center rounded-lg text-[#3A322C] transition-colors hover:bg-[#EDE3D5] disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Optional Note */}
            <div>
              <label
                htmlFor="rsvp-note"
                className="block text-[11px] font-semibold tracking-[0.2em] text-[#6B5F55] uppercase"
              >
                Mensaje opcional
              </label>
              <textarea
                id="rsvp-note"
                rows={2}
                maxLength={220}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  attendance === 'yes'
                    ? 'Escribe un saludo o si tienes alguna preferencia alimenticia'
                    : 'Deja unas palabras para Dulce Yanid'
                }
                className="mt-2.5 w-full resize-none rounded-xl border border-[#DDD2C1] bg-[#F5EFE6]/55 px-4 py-3 text-[14px] leading-relaxed text-[#3A322C] placeholder:text-[#9A8D80] transition-colors focus:border-[#B89B5E] focus:bg-[#FBF8F3] focus:outline-none"
              />
            </div>

            {/* Subtle Message Preview */}
            <div className="border-t border-[#EAE0D0] pt-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-medium tracking-[0.2em] text-[#826731] uppercase">
                  Vista previa del mensaje
                </span>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B5F55] transition-colors hover:text-[#3A322C]"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#826731]" aria-hidden="true" />
                      <span className="text-[#826731]">Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
              <p className="font-display mt-2 text-lg leading-snug text-[#4E443C] italic">
                “{formattedMessage}”
              </p>
            </div>

            {/* Primary WhatsApp CTA */}
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleConfirmClick}
                className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-full bg-[#3A322C] px-6 text-xs font-semibold tracking-[0.14em] text-[#FBF8F3] uppercase shadow-[0_14px_32px_-14px_rgba(58,50,44,0.45)] transition-[background-color,transform] duration-200 hover:bg-[#2A231E] active:scale-[0.99]"
              >
                <MessageCircle className="h-4 w-4 text-[#DFC487]" aria-hidden="true" />
                <span>Confirmar asistencia por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
