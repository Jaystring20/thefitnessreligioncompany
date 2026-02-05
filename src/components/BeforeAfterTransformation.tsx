import { useState, useEffect } from 'react';
import { Sparkles, AlertTriangle } from 'lucide-react';
import beforeImage from '@/assets/before-transformation.jpg';
import afterImage from '@/assets/after-transformation.jpg';

const BeforeAfterTransformation = () => {
  const [showAfter, setShowAfter] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowAfter(prev => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
      {/* Background glow effect */}
      <div className={`absolute inset-0 transition-all duration-1000 ${
        showAfter 
          ? 'bg-gradient-to-br from-primary/20 via-transparent to-accent/20' 
          : 'bg-gradient-to-br from-destructive/20 via-transparent to-muted'
      }`} />
      
      {/* Before Image */}
      <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
        showAfter ? 'opacity-0 scale-105 blur-sm' : 'opacity-100 scale-100 blur-0'
      }`}>
        <img 
          src={beforeImage} 
          alt="Uncoordinated space before transformation" 
          className="w-full h-full object-cover"
        />
        {/* Before overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* After Image */}
      <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
        showAfter ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-95 blur-sm'
      }`}>
        <img 
          src={afterImage} 
          alt="Beautiful space after Innerspace transformation" 
          className="w-full h-full object-cover"
        />
        {/* After overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Status Badge */}
      <div className={`absolute top-4 left-4 transition-all duration-500 ${
        showAfter ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
      }`}>
        <div className="glass-light dark:glass-dark px-4 py-2 rounded-full flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent animate-pulse" />
          <span className="text-sm font-semibold text-foreground">After Innerspace</span>
        </div>
      </div>

      <div className={`absolute top-4 left-4 transition-all duration-500 ${
        !showAfter ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
      }`}>
        <div className="glass-light dark:glass-dark px-4 py-2 rounded-full flex items-center gap-2 border border-destructive/30">
          <AlertTriangle className="w-4 h-4 text-destructive" />
          <span className="text-sm font-semibold text-foreground">Before</span>
        </div>
      </div>

      {/* Bottom caption */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className={`glass-light dark:glass-dark rounded-xl p-4 transition-all duration-700 ${
          showAfter ? 'border-primary/30' : 'border-destructive/30'
        } border`}>
          <p className={`text-sm font-medium transition-all duration-500 ${
            showAfter ? 'text-foreground' : 'text-muted-foreground'
          }`}>
            {showAfter 
              ? "✨ A space that truly reflects your vision and lifestyle"
              : "Uncoordinated, confusing spaces that don't reflect your vision"
            }
          </p>
        </div>
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button 
          onClick={() => setShowAfter(false)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            !showAfter 
              ? 'bg-destructive scale-110' 
              : 'bg-muted-foreground/40 hover:bg-muted-foreground/60'
          }`}
          aria-label="Show before"
        />
        <button 
          onClick={() => setShowAfter(true)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            showAfter 
              ? 'bg-primary scale-110' 
              : 'bg-muted-foreground/40 hover:bg-muted-foreground/60'
          }`}
          aria-label="Show after"
        />
      </div>

      {/* Shimmer effect on transition */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
        showAfter ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
      </div>
    </div>
  );
};

export default BeforeAfterTransformation;
