import { motion } from 'framer-motion';
import { INTRO_MS, EASE_OUT } from '../utils/motion';
import './Loader.css';

// Short intro with the monogram + progress bar, shown once per session.
export default function Loader() {
  return (
    <motion.div className="loader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
      <div className="loader__inner">
        <motion.img
          className="loader__mark"
          src="/logo.webp"
          alt="Loading"
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        />
        <div className="loader__bar">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: INTRO_MS / 1000, ease: EASE_OUT }}
          />
        </div>
      </div>
    </motion.div>
  );
}
