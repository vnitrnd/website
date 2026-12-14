import {BrowserRouter, Route, Routes, useLocation} from 'react-router-dom';
import {MotionConfig, motion} from 'motion/react';
import {MenuProvider} from './context/MenuContext';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ProjectDetailPage} from './pages/ProjectDetailPage';
import {NotFoundPage} from './pages/NotFoundPage';

/**
 * Fades each new page in. Opacity only — a transform here would become the containing
 * block for the `position: fixed` drawers and lightboxes on the project pages.
 */
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <motion.div
      key={location.pathname}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      transition={{duration: 0.35, ease: 'easeOut'}}
    >
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </motion.div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <MenuProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-[#1D1D1F]">
            <Navbar />
            <div className="flex-1">
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>
        </BrowserRouter>
      </MenuProvider>
    </MotionConfig>
  );
}
