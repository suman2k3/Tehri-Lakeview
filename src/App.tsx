import React, { useEffect, useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ContactPopup } from './components/ContactPopup';
import { RouteSEO } from './components/RouteSEO';

// Route-based code splitting for fast initial page load
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Rooms = lazy(() => import('./pages/Rooms').then(m => ({ default: m.Rooms })));
const Dining = lazy(() => import('./pages/Dining').then(m => ({ default: m.Dining })));
const Gallery = lazy(() => import('./pages/Gallery').then(m => ({ default: m.Gallery })));
const Contact = lazy(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const Terms = lazy(() => import('./pages/Terms').then(m => ({ default: m.Terms })));
const Cancellation = lazy(() => import('./pages/Cancellation').then(m => ({ default: m.Cancellation })));
const Privacy = lazy(() => import('./pages/Privacy').then(m => ({ default: m.Privacy })));

// ScrollToTop helper component to reset scroll position on route changes
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

// Subtle fallback loader during route transitions
const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-luxury-cream">
    <div className="w-8 h-8 border-2 border-luxury-gold border-t-transparent rounded-full animate-spin" />
  </div>
);

const AppContent: React.FC = () => {
  const { pathname } = useLocation();
  const [isContactPopupOpen, setIsContactPopupOpen] = useState(false);

  useEffect(() => {
    // Avoid covering the Contact page's own form if the user lands directly on /contact
    if (pathname === '/contact') return;

    const timer = setTimeout(() => {
      setIsContactPopupOpen(true);
    }, 600);

    return () => clearTimeout(timer);
    // Run only once when the site is opened
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <RouteSEO />
      <ScrollToTop />
      <ContactPopup
        isOpen={isContactPopupOpen}
        onClose={() => setIsContactPopupOpen(false)}
      />
      <div className="flex flex-col min-h-screen bg-luxury-cream">
        {/* Navigation Bar */}
        <Navbar />

        {/* Page Content with Lazy Loading */}
        <main className="flex-grow pt-20">
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/rooms" element={<Rooms />} />
              <Route path="/dining" element={<Dining />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/cancellation" element={<Cancellation />} />
              <Route path="/privacy" element={<Privacy />} />
            </Routes>
          </Suspense>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Floating Quick Action & Social Media Buttons */}
        <div className="fixed right-4 bottom-8 z-50 flex flex-col space-y-3">
          <button
            type="button"
            onClick={() => setIsContactPopupOpen(true)}
            className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full bg-[#284B63] text-white border border-luxury-gold/40 hover:bg-[#1F3443] hover:scale-110 transition-all duration-300 shadow-lg cursor-pointer"
            aria-label="Open Inquiry Form"
            title="Quick Inquiry Form"
          >
            <ClipboardList className="w-5 h-5" />
          </button>
          <a
            href="https://www.facebook.com/profile.php?id=61589532052596"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:scale-110 hover:brightness-110 transition-all duration-300 shadow-lg"
            aria-label="Visit Facebook Page"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/tehrilakeviewsunrisecottages/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 md:w-11 md:h-11 flex items-center justify-center rounded-full text-white bg-[linear-gradient(45deg,#f09433_0%,#e6683c_25%,#dc2743_50%,#cc2366_75%,#bc1888_100%)] hover:scale-110 hover:brightness-110 transition-all duration-300 shadow-lg"
            aria-label="Visit Instagram Page"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-5 h-5"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
