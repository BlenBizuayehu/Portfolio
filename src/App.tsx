import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Company from './components/Company';
import Skills from './components/Skills';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => (
  <div className="grain min-h-screen bg-ink">
    <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-ink">
      Skip to projects
    </a>
    <Header />
    <main>
      <Hero />
      <Projects />
      <Company />
      <Skills />
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default App;
