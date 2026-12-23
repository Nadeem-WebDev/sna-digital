import { useMotionValue, useSpring } from 'framer-motion';
import { useState, useCallback, useEffect } from 'react';

const SPRING_CONFIG = { stiffness: 280, damping: 20, mass: 0.4 };

export const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    setMousePosition({
      x: e.clientX,
      y: e.clientY,
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);

  return mousePosition;
};

export const useReducedMotionPreference = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
};

export const useMagneticButton = ({ strength = 0.28, maxOffset = 14 } = {}) => {
  const prefersReducedMotion = useReducedMotionPreference();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);

  const onMouseMove = useCallback(
    (e) => {
      if (prefersReducedMotion) return;
      if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      // Subtract current spring offset so the pull is calculated from the resting center
      const offsetX = (e.clientX - (rect.left + rect.width / 2 - springX.get())) * strength;
      const offsetY = (e.clientY - (rect.top + rect.height / 2 - springY.get())) * strength;

      x.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX)));
      y.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY)));
    },
    [prefersReducedMotion, strength, maxOffset, x, y, springX, springY]
  );

  const onMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  useEffect(() => {
    if (prefersReducedMotion) {
      x.set(0);
      y.set(0);
    }
  }, [prefersReducedMotion, x, y]);

  return { style: { x: springX, y: springY }, onMouseMove, onMouseLeave };
};
