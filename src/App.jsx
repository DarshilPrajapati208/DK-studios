import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';
import CustomCursor from './components/CustomCursor';
import IntroAnimation from './components/IntroAnimation';

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  useEffect(() => {
    // SAFE FALLBACK: Guarantee the main website renders after 6s max
    // even if IntroAnimation crashes, fails, or is blocked.
    const failsafe = setTimeout(() => {
      setIntroFinished(true);
    }, 6000);
    return () => clearTimeout(failsafe);
  }, []);

  return (
    <div className="app-container">
      {!introFinished && <IntroAnimation onComplete={() => setIntroFinished(true)} />}
      <div className="global-mouse-glow" />
      <CustomCursor />
      <Router>
        <div style={{ opacity: introFinished ? 1 : 0, transition: 'opacity 0.8s ease', pointerEvents: introFinished ? 'auto' : 'none' }}>
          <ScrollToTop />
          <Navbar />
          <main className={`main-content ${introFinished ? 'animate-fade-in' : ''}`}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          {introFinished && <Footer />}
        </div>
      </Router>
    </div>
  );
}

export default App;
