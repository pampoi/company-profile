import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const AnimatedSection = ({ 
  children, 
  className = '', 
  threshold = 0.3,
  delay = 0,
  direction = 'up',
  duration = 0.6
}) => {
  const { ref, isInView } = useScrollAnimation(threshold);

  const getInitialAnimation = () => {
    switch (direction) {
      case 'up':
        return { y: 50, opacity: 0 };
      case 'down':
        return { y: -50, opacity: 0 };
      case 'left':
        return { x: 50, opacity: 0 };
      case 'right':
        return { x: -50, opacity: 0 };
      case 'scale':
        return { scale: 0.9, opacity: 0 };
      default:
        return { y: 50, opacity: 0 };
    }
  };

  const getAnimateAnimation = () => {
    switch (direction) {
      case 'up':
      case 'down':
        return { y: 0, opacity: 1 };
      case 'left':
      case 'right':
        return { x: 0, opacity: 1 };
      case 'scale':
        return { scale: 1, opacity: 1 };
      default:
        return { y: 0, opacity: 1 };
    }
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={getInitialAnimation()}
      animate={isInView ? getAnimateAnimation() : getInitialAnimation()}
      transition={{
        duration: duration,
        delay: delay,
        ease: [0.25, 0.1, 0.25, 1] // Custom ease curve
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;