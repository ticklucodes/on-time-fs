import React from 'react';
import Hero from './components/Hero';
import Services from './components/Services';
import Reviews from './components/Reviews';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App(){
  return (
    <div className='app'>
      <Hero />
      <Services />
      <Reviews />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
