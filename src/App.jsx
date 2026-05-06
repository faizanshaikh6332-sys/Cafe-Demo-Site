import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import QRMenu from './components/QRMenu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* 1. Cinematic scroll-expansion video hero */}
        <Hero />

        {/* 2. About Cafe */}
        <About />

        {/* 3. Menu with 6 categories */}
        <Menu />

        {/* 4. QR Menu Section */}
        <QRMenu />

        {/* 5. Gallery */}
        <Gallery />

        {/* 6. Reviews */}
        <Reviews />

        {/* 8. Contact */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
