// The static HTML must be legible before hydration and without an intersection observer.
// Use a small positional effect only. Never hide headings, product copy or links.
import { motion, useReducedMotion } from 'framer-motion';

export const Reveal = ({ children, delay = 0, y = 10, className = '', as = 'div', ...props }) => {
  const Tag = motion[as] || motion.div;
  const reduced = useReducedMotion();
  return (
    <Tag className={className} initial={false}
      whileInView={reduced ? undefined : { y: [Math.min(y, 10), 0] }}
      viewport={{ once: true }} transition={{ duration: 0.35, delay }} {...props}>
      {children}
    </Tag>
  );
};

export const Stagger = ({ children, className }) => <div className={className}>{children}</div>;
export const StaggerItem = Reveal;
