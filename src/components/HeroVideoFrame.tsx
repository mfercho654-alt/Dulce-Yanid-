import {SlidersHorizontal, Volume2, VolumeX} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {EVENT_CONFIG} from '../config/event';

export function HeroVideoFrame() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showControls, setShowControls] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [useFallbackSrc, setUseFallbackSrc] = useState(false);

  const activeVideoSrc = useFallbackSrc
    ? EVENT_CONFIG.videoFallbackSrc
    : EVENT_CONFIG.videoSrc;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Enforce muted & inline attributes directly on the DOM node for iOS/Safari
    video.defaultMuted = true;
    video.muted = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');
    video.play().catch(() => {});

    const onFirstInteraction = () => {
      const currentVideo = videoRef.current;
      if (currentVideo && currentVideo.paused) {
        currentVideo.play().catch(() => {});
      }
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('click', onFirstInteraction);
    };

    window.addEventListener('touchstart', onFirstInteraction, {passive: true});
    window.addEventListener('click', onFirstInteraction, {passive: true});

    return () => {
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('click', onFirstInteraction);
    };
  }, [activeVideoSrc]);

  const handleToggleAudio = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      try {
        video.muted = false;
        await video.play();
        setIsMuted(false);
      } catch {
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      }
    } else {
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    }
  };

  const handleVideoError = () => {
    if (!useFallbackSrc) {
      setUseFallbackSrc(true);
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
        {/* Instant real cake poster backdrop so the frame is never blank */}
        <img
          src={EVENT_CONFIG.videoPosterSrc}
          alt="Pastel blanco con perlas y velas doradas encendidas"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Real HTML5 H.264 video with strict muted autoplay & zero blocking overlay */}
        <video
          key={activeVideoSrc}
          ref={videoRef}
          src={activeVideoSrc}
          poster={EVENT_CONFIG.videoPosterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={showControls}
          onError={handleVideoError}
          {...({'webkit-playsinline': ''} as Record<string, string>)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Measured subtle scrim along bottom for text/control legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#1A1410]/85 via-[#1A1410]/36 to-transparent"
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
        <div className="absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={isMuted ? 'Activar sonido del video' : 'Silenciar video'}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1A1410]/60 px-3.5 text-[11px] font-medium tracking-[0.08em] text-[#FBF8F3] backdrop-blur-md transition-colors hover:bg-[#1A1410]/85 whitespace-nowrap shrink-0"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#DFC487]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#DFC487]" aria-hidden="true" />
            )}
            <span>{isMuted ? 'Activar sonido' : 'Silenciar'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowControls((prev) => !prev)}
            aria-pressed={showControls}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1A1410]/60 px-3.5 text-[11px] font-medium tracking-[0.08em] text-[#FBF8F3] backdrop-blur-md transition-colors hover:bg-[#1A1410]/85 whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#DFC487]" aria-hidden="true" />
            <span>{showControls ? 'Ocultar controles' : 'Controles'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
