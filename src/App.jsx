import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import SmoothScroll from './components/SmoothScroll';
import { LanguageProvider } from './context/LanguageContext';
import Preloader from './components/Preloader';
import { LazyMotion, domAnimation, AnimatePresence } from 'framer-motion';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <LanguageProvider>
      <LazyMotion features={domAnimation}>
        <AnimatePresence mode='wait'>
          {isLoading && <Preloader key="preloader" onComplete={() => setIsLoading(false)} />}
        </AnimatePresence>

        {!isLoading && (
          <>
            <Navbar />
            <SmoothScroll>
              <main className="App">
                <Hero />
                <About />
                <Projects />
                <Work />
                <Contact />
              </main>
            </SmoothScroll>
          </>
        )}
      </LazyMotion>
    </LanguageProvider>
  );
}

export default App;
