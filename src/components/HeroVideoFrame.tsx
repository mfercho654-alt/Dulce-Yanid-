import {SlidersHorizontal, Volume2, VolumeX} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {EVENT_CONFIG} from '../config/event';

export function HeroVideoFrame() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showControls, setShowControls] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const userToggledMuteRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let removeInteractionListeners = () => {};

    const startWithSoundOnInteraction = () => {
      if (userToggledMuteRef.current) {
        removeInteractionListeners();
        return;
      }
      video.muted = false;
      setIsMuted(false);
      video
        .play()
        .then(() => {
          removeInteractionListeners();
        })
        .catch(() => {
          // Keep muted fallback if the gesture still cannot unlock audio
          video.muted = true;
          setIsMuted(true);
        });
    };

    const attachInteractionListeners = () => {
      const events: Array<keyof WindowEventMap> = [
        'pointerdown',
        'touchstart',
        'keydown',
      ];
      events.forEach((evt) =>
        window.addEventListener(evt, startWithSoundOnInteraction, {passive: true}),
      );
      removeInteractionListeners = () => {
        events.forEach((evt) =>
          window.removeEventListener(evt, startWithSoundOnInteraction),
        );
      };
    };

    video.muted = false;
    setIsMuted(false);

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser blocked unmuted autoplay: play muted seamlessly and unlock audio on first tap
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {
          // Ignore secondary rejection
        });
        attachInteractionListeners();
      });
    }

    return () => {
      removeInteractionListeners();
    };
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    userToggledMuteRef.current = true;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      video.play().catch(() => {
        // Ignore playback promise rejection
      });
    }
  };

  return (
    <div className="relative mx-auto w-full max-w-[380px] lg:max-w-[410px]">
      {/* Delicate outer champagne halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2.25rem] border border-[#C5A869]/25"
      />

      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.75rem] bg-[#1F1813] shadow-[0_24px_64px_-22px_rgba(58,50,44,0.34)]">
        {/* Embedded vertical celebration video */}
        <video
          ref={videoRef}
          src={EVENT_CONFIG.videoSrc}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          controls={showControls}
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Measured subtle scrim along bottom for text/control legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1A1410]/85 via-[#1A1410]/36 to-transparent"
        />

        {/* Mobile-only overlay title over the gentle gradient inside the portrait frame */}
        <div className="pointer-events-none absolute inset-x-0 bottom-16 px-6 text-center lg:hidden">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#EDE3D5]/95 uppercase">
            {EVENT_CONFIG.eyebrow}
          </p>
          <p className="font-display mt-1 text-5xl leading-[1.02] font-normal tracking-tight text-[#FBF8F3]">
            {EVENT_CONFIG.honoreeName}
          </p>
        </div>

        {/* Discreet video control bar */}
        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1A1410]/55 px-3.5 text-[11px] font-medium tracking-[0.08em] text-[#FBF8F3] backdrop-blur-md transition-colors hover:bg-[#1A1410]/80 whitespace-nowrap shrink-0"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#DFC487]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#DFC487]" aria-hidden="true" />
            )}
            <span>{isMuted ? 'Sonido' : 'Silenciar'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowControls((prev) => !prev)}
            aria-pressed={showControls}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1A1410]/55 px-3.5 text-[11px] font-medium tracking-[0.08em] text-[#FBF8F3] backdrop-blur-md transition-colors hover:bg-[#1A1410]/80 whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#DFC487]" aria-hidden="true" />
            <span>{showControls ? 'Ocultar controles' : 'Controles'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
