import { Suspense, lazy, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, MotionConfig, m } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';
import SmoothScroll from './components/SmoothScroll';
// Home stays eager: it is the usual landing page
import Home from './pages/Home';

const ForClients = lazy(() => import('./pages/ForClients'));
const ForRecruiters = lazy(() => import('./pages/ForRecruiters'));
const Projects = lazy(() => import('./pages/Projects'));
const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const About = lazy(() => import('./pages/About'));
const Resources = lazy(() => import('./pages/Resources'));
const Contact = lazy(() => import('./pages/Contact'));
const Legal = lazy(() => import('./pages/Legal'));
const NotFound = lazy(() => import('./pages/NotFound'));

const loadMotion = () => import('./motion/features').then((mod) => mod.default);

function AnimatedRoutes() {
  const location = useLocation();
  // The first page appears at once; only later navigations fade in.
  const landing = useRef(location.pathname);
  const navigated = useRef(false);
  if (location.pathname !== landing.current) navigated.current = true;

  return (
    <m.main
      id="main-content"
      tabIndex={-1}
      key={location.pathname}
      initial={navigated.current ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
    >
      <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/for-clients" element={<ForClients />} />
          <Route path="/services" element={<ForClients />} />
          <Route path="/for-recruiters" element={<ForRecruiters />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<CaseStudy />} />
          <Route path="/about" element={<About />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal/:slug" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </m.main>
  );
}

export default function App() {
  return (
    <LazyMotion features={loadMotion} strict>
      <MotionConfig reducedMotion="user">
        <SmoothScroll>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <ScrollToTop />
          <Navbar />
          <AnimatedRoutes />
          <Footer />
          <WhatsAppButton />
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  );
}
