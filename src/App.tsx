import {ArrowDown, ChevronUp} from 'lucide-react';
import {Countdown} from './components/Countdown';
import {EventDetails} from './components/EventDetails';
import {GoldParticles} from './components/GoldParticles';
import {HeroVideoFrame} from './components/HeroVideoFrame';
import {Reveal} from './components/Reveal';
import {RsvpForm} from './components/RsvpForm';
import {EVENT_CONFIG} from './config/event';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#F5EFE6] text-[#3A322C]">
      {/* Subtle floating golden light particles */}
      <GoldParticles />

      {/* Minimal 3-zone sticky top bar */}
      <header className="sticky top-0 z-30 border-b border-[#DDD2C1]/70 bg-[#F5EFE6]/88 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#inicio"
            className="font-display text-2xl font-medium tracking-tight text-[#3A322C] whitespace-nowrap shrink-0"
          >
            {EVENT_CONFIG.honoreeName}
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-7 text-[11px] font-medium tracking-[0.18em] text-[#6B5F55] uppercase md:flex"
          >
            <a
              href="#detalles"
              className="transition-colors hover:text-[#3A322C] whitespace-nowrap shrink-0"
            >
              Detalles
            </a>
            <a
              href="#ubicacion"
              className="transition-colors hover:text-[#3A322C] whitespace-nowrap shrink-0"
            >
              Ubicación
            </a>
            <a
              href="#menu"
              className="transition-colors hover:text-[#3A322C] whitespace-nowrap shrink-0"
            >
              Menú
            </a>
          </nav>

          <a
            href="#confirmar"
            className="inline-flex min-h-[38px] items-center rounded-full border border-[#B89B5E] px-4 text-[11px] font-medium tracking-[0.14em] text-[#3A322C] uppercase transition-colors hover:bg-[#B89B5E] hover:text-[#FBF8F3] whitespace-nowrap shrink-0"
          >
            Confirmar
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main id="inicio" className="relative z-10">
        {/* Hero Spread: Vertical Video Frame + Invitation Title + Countdown */}
        <section className="mx-auto max-w-6xl px-5 pt-8 pb-16 sm:px-8 sm:pt-12 lg:pt-14 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Left / Top: Elegant Vertical Video Frame */}
            <div className="animate-hero-fade lg:col-span-5">
              <HeroVideoFrame />
            </div>

            {/* Right / Below: Editorial Heading, Message, Countdown & Primary CTA */}
            <div className="animate-hero-fade lg:col-span-7">
              <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
                {/* Desktop headline (mobile displays cleanly over the frame gradient) */}
                <div className="hidden lg:block">
                  <p className="text-xs font-medium tracking-[0.26em] text-[#826731] uppercase">
                    {EVENT_CONFIG.eyebrow}
                  </p>
                  <h1 className="font-display mt-3 text-[4.5rem] leading-[0.98] font-normal tracking-tight text-[#3A322C] xl:text-[5.25rem]">
                    {EVENT_CONFIG.honoreeName}
                  </h1>
                  <div
                    aria-hidden="true"
                    className="mt-6 h-px w-20 bg-[#C5A869]"
                  />
                </div>

                {/* Accessible screen-reader h1 on mobile (visible title is rendered over gradient inside HeroVideoFrame) */}
                <h1 className="sr-only lg:hidden">
                  {EVENT_CONFIG.eyebrow} {EVENT_CONFIG.honoreeName}
                </h1>

                {/* Subtle event metadata line — clean unboxed typography */}
                <p className="text-xs font-medium tracking-[0.18em] text-[#826731] uppercase lg:mt-6">
                  <span>{EVENT_CONFIG.dateLabel}</span>
                  <span aria-hidden="true" className="mx-2 text-[#C5A869]">
                    ·
                  </span>
                  <span>{EVENT_CONFIG.timeLabel}</span>
                  <span aria-hidden="true" className="mx-2 text-[#C5A869]">
                    ·
                  </span>
                  <span>Montréal</span>
                </p>

                {/* Warm Invitation Copy */}
                <p className="mt-5 text-[15px] leading-[1.8] font-light text-[#554A41] sm:text-base">
                  {EVENT_CONFIG.invitationMessage}
                </p>

                {/* Dynamic Live Countdown */}
                <div className="mt-8">
                  <Countdown />
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
                  <a
                    href="#confirmar"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#3A322C] px-7 text-xs font-semibold tracking-[0.16em] text-[#FBF8F3] uppercase shadow-[0_12px_28px_-14px_rgba(58,50,44,0.45)] transition-[background-color,transform] duration-200 hover:bg-[#2A231E] active:scale-[0.99] whitespace-nowrap shrink-0"
                  >
                    <span>Confirmar asistencia</span>
                    <ArrowDown className="h-3.5 w-3.5 text-[#DFC487]" aria-hidden="true" />
                  </a>

                  <a
                    href={EVENT_CONFIG.menuUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-[#B89B5E] px-7 text-xs font-medium tracking-[0.16em] text-[#3A322C] uppercase transition-colors hover:bg-[#B89B5E]/12 whitespace-nowrap shrink-0"
                  >
                    Ver menú
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Soft beige band separating Event Details & Menu */}
        <div className="border-y border-[#E3D8C8] bg-[#EDE3D5]/45">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
            <EventDetails />
          </div>
        </div>

        {/* Interactive WhatsApp RSVP Section */}
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <RsvpForm />
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 border-t border-[#DDD2C1] bg-[#EDE3D5]/55">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col items-center px-5 py-12 text-center sm:px-8">
            <p className="font-display text-3xl font-normal text-[#3A322C]">
              {EVENT_CONFIG.honoreeName}
            </p>
            <p className="mt-3 text-xs tracking-[0.14em] text-[#6B5F55]">
              <span>{EVENT_CONFIG.dateLabel}</span>
              <span aria-hidden="true" className="mx-2 text-[#B89B5E]">
                ·
              </span>
              <span>{EVENT_CONFIG.timeLabel}</span>
              <span aria-hidden="true" className="mx-2 text-[#B89B5E]">
                ·
              </span>
              <span>{EVENT_CONFIG.address}</span>
            </p>
            <p className="font-display mt-5 text-lg text-[#826731] italic">
              Será un honor contar con tu presencia
            </p>

            <a
              href="#inicio"
              className="mt-7 inline-flex min-h-[44px] items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] text-[#6B5F55] uppercase transition-colors hover:text-[#3A322C]"
            >
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver arriba</span>
            </a>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}
