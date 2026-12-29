import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, X } from 'lucide-react';

export const ProductVideoShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inlineVideoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoadSources, setShouldLoadSources] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [saveData, setSaveData] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [userStarted, setUserStarted] = useState(false);
  const [isSoundModalOpen, setIsSoundModalOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

    const updateEnv = () => {
      setIsMobile(mqMobile.matches);
      setPrefersReducedMotion(mqMotion.matches);
      setSaveData(Boolean(conn?.saveData));
    };

    updateEnv();
    mqMobile.addEventListener('change', updateEnv);
    mqMotion.addEventListener('change', updateEnv);
    return () => {
      mqMobile.removeEventListener('change', updateEnv);
      mqMotion.removeEventListener('change', updateEnv);
    };
  }, []);

  const allowAutoplay = !isMobile && !prefersReducedMotion && !saveData;
  const useMobileSource = isMobile || saveData;
  const showTapToPlayPoster = !allowAutoplay && !userStarted;
  const mountVideoElement = shouldLoadSources && !showTapToPlayPoster;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoadSources(true);
      setIsInView(true);
      return;
    }

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadSources(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    loadObserver.observe(el);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.35 }
    );
    viewObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      viewObserver.disconnect();
    };
  }, []);

  const shouldPlayInline =
    mountVideoElement &&
    !isSoundModalOpen &&
    !hasEnded &&
    !userPaused &&
    (userStarted || (allowAutoplay && isInView));

  const attemptPlay = useCallback(() => {
    const vid = inlineVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, []);

  useEffect(() => {
    const vid = inlineVideoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;

    if (shouldPlayInline) {
      attemptPlay();
    } else if (!vid.paused) {
      vid.pause();
      setIsPlaying(false);
    }
  }, [shouldPlayInline, attemptPlay]);

  useEffect(() => {
    if (!isSoundModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSoundModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSoundModalOpen]);

  const handleTogglePlay = () => {
    const vid = inlineVideoRef.current;
    if (!shouldLoadSources) setShouldLoadSources(true);
    setUserStarted(true);

    if (!vid) return;
    if (!vid.paused && !vid.ended) {
      setUserPaused(true);
      vid.pause();
      setIsPlaying(false);
    } else {
      if (vid.ended) vid.currentTime = 0;
      setHasEnded(false);
      setUserPaused(false);
      attemptPlay();
    }
  };

  const handleReplay = () => {
    if (!shouldLoadSources) setShouldLoadSources(true);
    setUserStarted(true);
    setHasEnded(false);
    setUserPaused(false);
    const vid = inlineVideoRef.current;
    if (vid) {
      vid.currentTime = 0;
      attemptPlay();
    }
  };

  const handleOpenSoundModal = () => {
    const vid = inlineVideoRef.current;
    if (vid && !vid.paused) {
      vid.pause();
      setIsPlaying(false);
    }
    setIsSoundModalOpen(true);
  };

  return (
    <section
      id="video"
      ref={sectionRef}
      aria-labelledby="product-video-heading"
      className="scroll-mt-24 bg-surface-navy text-white py-14 lg:py-16 border-b border-border-navy"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left column: copy + CTAs */}
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center px-3 py-1 rounded-md border border-border-navy-strong bg-surface-navy-raised text-brand-emerald-bright font-mono text-xs font-semibold uppercase tracking-wider">
              30-Second Product Overview
            </span>
            <h2
              id="product-video-heading"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight"
            >
              See AgentV in action
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              From AI agent execution to independently verified business outcomes.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/platform#product-tour"
                className="px-5 py-2.5 rounded-lg bg-brand-emerald-bright text-surface-navy text-xs font-semibold hover:bg-white transition-colors"
              >
                Explore Product Tour →
              </a>
              <a
                href="/book-demo"
                className="px-5 py-2.5 rounded-lg border border-border-navy-strong bg-surface-navy-raised text-white hover:bg-surface-navy-overlay text-xs font-medium transition-colors"
              >
                Request Enterprise Demo
              </a>
            </div>
            <div>
              <button
                type="button"
                onClick={handleOpenSoundModal}
                className="inline-flex items-center gap-2 text-xs font-medium text-brand-emerald-bright hover:text-white transition-colors pt-1"
              >
                <Volume2 className="w-4 h-4" />
                <span>Watch with sound (narrated + captions)</span>
              </button>
            </div>
          </div>

          {/* Right column: 16:9 video container + clean footer controls */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-border-navy-strong bg-[#060d1b] shadow-2xl">
              <div className="relative aspect-video bg-[#060d1b]">
                {mountVideoElement ? (
                  <video
                    key={useMobileSource ? 'mobile-720p' : 'desktop-1080p'}
                    ref={inlineVideoRef}
                    muted
                    playsInline
                    preload="metadata"
                    poster="/videos/agentv-intro-poster.webp"
                    onCanPlay={() => {
                      if (shouldPlayInline && inlineVideoRef.current?.paused) {
                        attemptPlay();
                      }
                    }}
                    onPlay={() => {
                      setIsPlaying(true);
                      setHasEnded(false);
                    }}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => {
                      setIsPlaying(false);
                      setHasEnded(true);
                    }}
                    className="w-full h-full object-cover"
                    aria-label="AgentV 30-second product introduction showing live Control Plane verification"
                  >
                    {useMobileSource ? (
                      <source src="/videos/agentv-intro-website-720p-muted.mp4" type="video/mp4" />
                    ) : (
                      <>
                        <source src="/videos/agentv-intro-website-1080p-muted.mp4" type="video/mp4" />
                        <source src="/videos/agentv-intro-website-1080p-muted.webm" type="video/webm" />
                      </>
                    )}
                  </video>
                ) : (
                  <img
                    src="/videos/agentv-intro-poster.webp"
                    alt="AgentV 30-second product introduction preview"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                )}

                {/* Mobile / reduced-motion / data-saver tap-to-play overlay */}
                {showTapToPlayPoster && (
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label="Play AgentV introduction video"
                    className="absolute inset-0 flex flex-col items-center justify-center bg-[#060d1b]/45 hover:bg-[#060d1b]/30 transition-colors"
                  >
                    <span className="w-16 h-16 rounded-full bg-brand-emerald-bright text-surface-navy flex items-center justify-center shadow-lg">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </span>
                    <span className="mt-3 px-3 py-1 rounded-full bg-[#060d1b]/85 border border-border-navy text-xs font-mono text-white">
                      Tap to play · 0:30
                    </span>
                  </button>
                )}
              </div>

              {/* Dedicated controls bar beneath video (zero overlap with captions) */}
              <div className="bg-surface-navy-raised border-t border-border-navy px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060d1b] hover:bg-surface-navy-overlay border border-border-navy text-xs font-medium text-white transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause' : hasEnded ? 'Play' : 'Resume'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay video"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060d1b] hover:bg-surface-navy-overlay border border-border-navy text-xs font-medium text-slate-200 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Replay</span>
                  </button>
                  <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400 pl-1">
                    {isPlaying ? '0:30 · Playing muted' : hasEnded ? '0:30 · Finished' : '0:30 · Paused'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleOpenSoundModal}
                  aria-label="Watch narrated version with sound"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#060d1b] hover:bg-surface-navy-overlay border border-brand-emerald/60 text-xs font-medium text-brand-emerald-bright transition-colors"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Watch with sound</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Narrated video modal with WebVTT captions */}
      {isSoundModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="AgentV narrated product introduction"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060d1b]/85 backdrop-blur-md p-4"
          onClick={() => setIsSoundModalOpen(false)}
        >
          <div
            className="relative w-full max-w-5xl rounded-2xl border border-border-navy-strong bg-surface-navy shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border-navy bg-surface-navy-raised">
              <span className="text-xs font-mono uppercase tracking-wider text-brand-emerald-bright">
                AgentV · Narrated Product Overview (0:30)
              </span>
              <button
                type="button"
                onClick={() => setIsSoundModalOpen(false)}
                aria-label="Close video modal"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-surface-navy-overlay transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-[#060d1b]">
              <video
                controls
                autoPlay
                playsInline
                poster="/videos/agentv-intro-poster.webp"
                className="w-full h-full"
              >
                <source src="/videos/agentv-intro-narrated-1080p.mp4" type="video/mp4" />
                <track
                  kind="captions"
                  src="/videos/agentv-intro.vtt"
                  srcLang="en"
                  label="English"
                  default
                />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
