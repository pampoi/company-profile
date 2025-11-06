import React from 'react';
import { motion } from 'framer-motion';

const AnimatedItem = ({ 
  children, 
  className = '', 
  delay = 0,
  direction = 'up',
  duration = 0.5
}) => {
  const getInitialAnimation = () => {
    switch (direction) {
      case 'up':
        return { y: 30, opacity: 0 };
      case 'down':
        return { y: -30, opacity: 0 };
      case 'left':
        return { x: 30, opacity: 0 };
      case 'right':
        return { x: -30, opacity: 0 };
      case 'scale':
        return { scale: 0.8, opacity: 0 };
      default:
        return { y: 30, opacity: 0 };
    }
  };

  return (
    <motion.div
      className={className}
      initial={getInitialAnimation()}
      whileInView={{
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1
      }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: duration,
        delay: delay,
        ease: "easeOut"
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedItem;