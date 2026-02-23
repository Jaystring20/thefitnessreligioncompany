import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { PlayIcon } from '@hugeicons/core-free-icons';
import useScrollAnimation from '@/hooks/useScrollAnimation';
import ManifestoVideoDialog from '@/components/ManifestoVideoDialog';

const ManifestoSection = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.15 });

  return (
    <section className="py-16 md:py-24 bg-primary relative overflow-hidden">
      <div
        ref={ref}
        className={`section-container transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="text-center mb-8">
          <span className="text-xs font-bold tracking-[0.3em] text-secondary/70 uppercase">Now Playing</span>
          <h2 className="text-3xl md:text-5xl font-black text-primary-foreground mt-2">
            The <span className="text-accent">Manifesto</span>
          </h2>
          <p className="text-primary-foreground/60 mt-3 max-w-lg mx-auto text-sm md:text-base">
            This is more than a challenge. Watch the film that started the movement.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => setDialogOpen(true)}
            className="relative w-full aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-secondary/10 hover:border-secondary/30 transition-all duration-500"
          >
            {/* Video thumbnail – first frame via preload */}
            <video
              src="/gallery/manifesto-video.mp4"
              preload="metadata"
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-accent/90 group-hover:bg-accent flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg shadow-accent/30">
                <HugeiconsIcon icon={PlayIcon} size={32} className="text-accent-foreground ml-1" />
              </div>
            </div>
          </button>
        </div>
      </div>

      <ManifestoVideoDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </section>
  );
};

export default ManifestoSection;
