import { useEffect, useRef, useState } from 'react';

interface UseScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export const useScrollAnimation = (options: UseScrollAnimationOptions = {}) => {
  const { threshold = 0.1, rootMargin = '0px', triggerOnce = true } = options;
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
};

// Animation variants for different entrance effects
export const animationVariants = {
  fadeUp: 'opacity-0 translate-y-8',
  fadeUpVisible: 'opacity-100 translate-y-0',
  fadeLeft: 'opacity-0 -translate-x-12',
  fadeLeftVisible: 'opacity-100 translate-x-0',
  fadeRight: 'opacity-0 translate-x-12',
  fadeRightVisible: 'opacity-100 translate-x-0',
  scaleIn: 'opacity-0 scale-90',
  scaleInVisible: 'opacity-100 scale-100',
  fadeIn: 'opacity-0',
  fadeInVisible: 'opacity-100',
};

// Hook for staggered children animations
export const useStaggerAnimation = (itemCount: number, baseDelay: number = 100) => {
  const { ref, isVisible } = useScrollAnimation();
  
  const getDelay = (index: number) => ({
    transitionDelay: `${index * baseDelay}ms`
  });

  return { ref, isVisible, getDelay };
};

export default useScrollAnimation;
