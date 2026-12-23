import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import './ScrollProgress.css';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const reduce = useReducedMotion();
  return <motion.div className="scroll-progress" style={{ scaleX: reduce ? scrollYProgress : smooth }} aria-hidden="true" />;
}
