import { useRef, useCallback, useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { PlayIcon, VolumeHighIcon, VolumeMute02Icon } from '@hugeicons/core-free-icons';
import useScrollAnimation from '@/hooks/useScrollAnimation';
import { useSiteContent } from '@/hooks/useSiteContent';

const MANIFESTO_DEFAULTS = {
  video_url: '/gallery/manifesto-video.mp4',
  title: 'The Manifesto',
  description: 'This is more than a challenge. Watch the film that started the movement.',
};

const ManifestoSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.15 });
  const { content } = useSiteContent('manifesto', MANIFESTO_DEFAULTS);

  const handleMouseEnter = useCallback(() => {
    videoRef.current?.play();
    setIsPlaying(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    videoRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const handleTap = useCallback(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  }, [isPlaying]);

  return (
    <section className="py-16 md:py-24 bg-primary relative overflow-hidden">
      <div
        ref={ref}
        className={`section-container transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="text-center mb-8">
          <span className="text-xs font-bold tracking-[0.3em] text-secondary/70 uppercase">Now Playing</span>
          <h2 className="text-3xl md:text-5xl font-black text-primary-foreground mt-2">
            {content.title?.includes('Manifesto') ? (
              <>The <span className="text-accent">Manifesto</span></>
            ) : content.title}
          </h2>
          <p className="text-primary-foreground/60 mt-3 max-w-lg mx-auto text-sm md:text-base">
            {content.description}
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleTap}
            className="relative w-full aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-secondary/10 hover:border-secondary/30 transition-all duration-500"
          >
            <video
              ref={videoRef}
              loop
              muted={isMuted}
              playsInline
              preload="auto"
              className="absolute inset-0 w-full h-full object-cover"
              src="/gallery/manifesto-video.mp4"
            />

            {/* Mute/Unmute Toggle */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                const next = !isMuted;
                setIsMuted(next);
                if (videoRef.current) videoRef.current.muted = next;
              }}
              className="absolute bottom-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center transition-all duration-300 border border-secondary/20"
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              <HugeiconsIcon icon={isMuted ? VolumeMute02Icon : VolumeHighIcon} size={18} className="text-primary-foreground" />
            </button>

            {/* Overlay – fades out on hover */}
            <div className={`absolute inset-0 bg-black/50 group-hover:bg-transparent transition-all duration-500 flex items-center justify-center group-hover:opacity-0 pointer-events-none ${isPlaying ? 'opacity-0' : 'opacity-100'}`}>
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent/90 flex items-center justify-center shadow-lg shadow-accent/30">
                <HugeiconsIcon icon={PlayIcon} size={32} className="text-accent-foreground ml-1" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManifestoSection;
