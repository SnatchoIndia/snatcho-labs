import { MotionConfig, motion } from 'motion/react';

export const MOTION_EASE = [0.16, 1, 0.3, 1];

export const MOTION_TIMING = {
  fast: 0.2,
  base: 0.4,
  slow: 0.55,
};

export function MotionRoot({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Scroll-triggered editorial reveal using compositor-only transform + opacity.
 * Above-the-fold hero elements should NOT wrap in Reveal with opacity: 0.
 */
export function Reveal({
  children,
  delay = 0,
  y = 14,
  className = '',
  as = 'div',
}) {
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: MOTION_TIMING.base,
        delay,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </Component>
  );
}

/**
 * Lightweight route-entry transition keeping first-paint immediate.
 */
export function PageFrame({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.92, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: MOTION_TIMING.fast, ease: MOTION_EASE }}
    >
      {children}
    </motion.div>
  );
}
