import { useRef, useCallback } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';

interface ManifestoVideoDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ManifestoVideoDialog = ({ open, onOpenChange }: ManifestoVideoDialogProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleOpenChange = useCallback((value: boolean) => {
    if (!value && videoRef.current) {
      videoRef.current.pause();
    }
    onOpenChange(value);
  }, [onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-5xl w-[95vw] p-0 bg-black/95 border-secondary/20 rounded-2xl overflow-hidden">
        <DialogTitle className="sr-only">The 2004 M00VE Manifesto</DialogTitle>
        <video
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          autoPlay={open}
          className="w-full h-auto max-h-[85vh] object-contain"
          src="/gallery/manifesto-video.mp4"
        />
      </DialogContent>
    </Dialog>
  );
};

export default ManifestoVideoDialog;
