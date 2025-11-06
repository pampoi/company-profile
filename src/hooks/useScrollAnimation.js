import { useInView } from 'framer-motion';
import { useRef } from 'react';

export const useScrollAnimation = (threshold = 0.3) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    threshold: threshold,
    once: false // Set true jika ingin animasi sekali saja
  });

  return { ref, isInView };
};