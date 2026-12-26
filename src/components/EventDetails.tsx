import {
  CalendarPlus,
  Check,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  UtensilsCrossed,
} from 'lucide-react';
import {useState} from 'react';
import {buildCalendarIcsContent, EVENT_CONFIG} from '../config/event';
import {Reveal} from './Reveal';

export function EventDetails() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleDownloadCalendar = () => {
    const ics = buildCalendarIcsContent();
    const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'celebracion-dulce-yanid.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="space-y-16 lg:space-y-24">
      {/* Event Details Grid */}
      <section id="detalles" className="scroll-mt-20">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#826731] uppercase">
            Detalles del evento
          </p>
          <h2 className="font-display mt-3 text-4xl font-normal text-[#3A322C] sm:text-5xl">
            Una velada para recordar
          </h2>
          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-px w-16 bg-[#C5A869]/70"
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {/* Date & Time Card */}
          <Reveal delayMs={60}>
            <article className="flex h-full flex-col justify-between rounded-2xl bg-[#FBF8F3] p-8 shadow-[0_14px_42px_-20px_rgba(58,50,44,0.16)] sm:p-10">
              <div>
                <div className="flex items-center gap-3 text-[#826731]">
                  <Clock className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                  <span className="text-[11px] font-medium tracking-[0.22em] uppercase">
                    Fecha y hora
                  </span>
                </div>
                <h3 className="font-display mt-5 text-3xl font-medium text-[#3A322C] sm:text-4xl">
                  {EVENT_CONFIG.dateLabel}
                </h3>
                <p className="mt-2 text-base font-light tracking-[0.06em] text-[#6B5F55]">
                  {EVENT_CONFIG.timeLabel} · Hora de Montréal
                </p>
              </div>

              <div className="mt-8 border-t border-[#EAE0D0] pt-6">
                <button
                  type="button"
                  onClick={handleDownloadCalendar}
                  className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium tracking-[0.16em] text-[#826731] uppercase transition-colors hover:text-[#3A322C]"
                >
                  <CalendarPlus className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                  <span>Guardar en mi calendario</span>
                </button>
              </div>
            </article>
          </Reveal>

          {/* Location Card */}
          <Reveal delayMs={140}>
            <article
              id="ubicacion"
              className="flex h-full scroll-mt-20 flex-col justify-between rounded-2xl bg-[#FBF8F3] p-8 shadow-[0_14px_42px_-20px_rgba(58,50,44,0.16)] sm:p-10"
            >
              <div>
                <div className="flex items-center gap-3 text-[#826731]">
                  <MapPin className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                  <span className="text-[11px] font-medium tracking-[0.22em] uppercase">
                    Ubicación
                  </span>
                </div>
                <h3 className="font-display mt-5 text-3xl font-medium text-[#3A322C] sm:text-4xl">
                  {EVENT_CONFIG.venueName}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed font-light text-[#6B5F55]">
                  {EVENT_CONFIG.address}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#EAE0D0] pt-6">
                <a
                  href={EVENT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#B89B5E] px-5 text-xs font-medium tracking-[0.14em] text-[#3A322C] uppercase transition-colors hover:bg-[#B89B5E] hover:text-[#FBF8F3] whitespace-nowrap shrink-0"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.7]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#6B5F55] uppercase transition-colors hover:text-[#3A322C] whitespace-nowrap shrink-0"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#826731]" aria-hidden="true" />
                      <span className="text-[#826731]">Copiada</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar dirección</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          </Reveal>
        </div>

        {/* Important Reservation Note */}
        <Reveal delayMs={180} className="mt-6 lg:mt-8">
          <div className="rounded-2xl border border-[#D4C3A3] bg-[#EDE3D5]/75 px-7 py-8 text-center sm:px-12 sm:py-9">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#826731] uppercase">
              Nota importante · Reservación
            </p>
            <p className="font-display mx-auto mt-3 max-w-2xl text-2xl leading-snug font-normal text-[#3A322C] sm:text-[1.7rem]">
              {EVENT_CONFIG.reservationNote}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Restaurant Menu Highlight */}
      <section id="menu" className="scroll-mt-20">
        <Reveal>
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-[1.75rem] bg-[#FBF8F3] shadow-[0_18px_50px_-24px_rgba(58,50,44,0.2)] lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#3A322C] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]">
              <img
                src={EVENT_CONFIG.dinnerImageSrc}
                alt="Mesa reservada a la luz de las velas en un ambiente cálido y elegante"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241C16]/30 via-transparent to-transparent"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-6 lg:p-14">
              <div className="flex items-center gap-2.5 text-[#826731]">
                <UtensilsCrossed className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-[0.22em] uppercase">
                  Gastronomía
                </span>
              </div>

              <h2 className="font-display mt-4 text-4xl leading-[1.08] font-normal text-[#3A322C] sm:text-5xl">
                Descubre la propuesta del restaurante
              </h2>

              <p className="mt-4 max-w-md text-[15px] leading-relaxed font-light text-[#6B5F55]">
                Explora con anticipación los platillos, bebidas y especialidades de{' '}
                <span className="font-medium text-[#3A322C]">
                  {EVENT_CONFIG.venueName}
                </span>{' '}
                para disfrutar al máximo la velada.
              </p>

              <div className="mt-8">
                <a
                  href={EVENT_CONFIG.menuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#B89B5E] px-8 text-xs font-semibold tracking-[0.16em] text-[#FBF8F3] uppercase shadow-[0_10px_28px_-12px_rgba(130,103,49,0.55)] transition-[background-color,transform] duration-200 hover:bg-[#A3874C] active:scale-[0.99] whitespace-nowrap shrink-0"
                >
                  <span>Ver menú del restaurante</span>
                  <ExternalLink className="h-3.5 w-3.5 stroke-[1.8]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
