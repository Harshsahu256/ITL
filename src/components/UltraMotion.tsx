import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useInView
} from 'motion/react';

/**
 * Editorial Masked Clip-Path Heading Reveal (Awwwards-style kinetic typography)
 */
export const SplitRevealHeading: React.FC<{
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}> = ({ text, as = 'h2', className = '' }) => {
  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]"
        >
          <motion.span
            initial={{ y: '105%', opacity: 0, rotateX: -28 }}
            whileInView={{ y: '0%', opacity: 1, rotateX: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.42,
              delay: idx * 0.045,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="inline-block will-change-transform"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
};

/**
 * Interactive 3D-Tilt Card with Live Mouse-Tracking Radial Spotlight
 */
export const TiltSpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
  delay?: number;
}> = ({
  children,
  className = '',
  spotlightColor = 'rgba(56, 189, 248, 0.24)',
  onClick,
  delay = 0
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false
  });

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 360, damping: 24, mass: 0.5 };
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-7, 7]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set(px - 0.5);
    rawY.set(py - 0.5);
    setMousePos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setMousePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.36, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
        transformStyle: 'preserve-3d'
      }}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-20"
        style={{
          opacity: mousePos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${mousePos.x}% ${mousePos.y}%, ${spotlightColor}, transparent 72%)`
        }}
      />
      {children}
    </motion.div>
  );
};

/**
 * Animated Numeric Counter that smoothly counts up when scrolled into view.
 */
export const AnimatedCounter: React.FC<{
  target: number;
  suffix?: string;
  formatCommas?: boolean;
  className?: string;
}> = ({ target, suffix = '', formatCommas = false, className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [displayVal, setDisplayVal] = useState<number>(target);

  useEffect(() => {
    if (!inView) return;
    let rafId = 0;
    const duration = 850;
    const startTime = performance.now();
    const startVal = target > 1900 ? target - 60 : 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = Math.round(startVal + (target - startVal) * eased);
      setDisplayVal(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  const formatted = formatCommas
    ? displayVal.toLocaleString('en-US')
    : String(displayVal);

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
};

/**
 * Magnetic Button with spring pull & crisp press physics.
 */
export const MagneticButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
  }
> = ({ children, className = '', onClick, type = 'button', ...rest }) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 420, damping: 20 });
  const springY = useSpring(y, { stiffness: 420, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.14);
    y.set(relY * 0.16);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      style={{ x: springX, y: springY }}
      className={className}
      {...(rest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
};

/**
 * Fast, Snappy Framer Motion Section Wrapper
 */
export const UltraSection: React.FC<{
  id?: string;
  className?: string;
  children: React.ReactNode;
}> = ({ id, className = '', children }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
};
