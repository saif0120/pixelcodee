import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRichMotion } from '../utils/motion';

// Gentle scroll parallax. Static on touch screens and with reduced motion.
export default function Parallax({ children, className, distance = 36 }) {
  const ref = useRef(null);
  const rich = useRichMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: rich ? y : 0 }}>{children}</motion.div>
    </div>
  );
}
