import React from 'react';
import Navigation from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import ImageCarousel from './components/ImageCarousel';
import './App.css';

function App() {
  return (
    <>
      <Navigation />
      <ImageCarousel />
      <main className="main-content">
        <Hero />
        <Features />
      </main>
      <Footer />
    </>
  );
}

export default App;
