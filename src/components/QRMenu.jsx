import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiSmartphone } from 'react-icons/fi';
import { GiCoffeeCup } from 'react-icons/gi';

const QRPlaceholder = () => (
  <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="200" height="200" rx="12" fill="#FAF3E0" />
    <rect x="14" y="14" width="56" height="56" rx="6" fill="none" stroke="#2C1A0E" strokeWidth="5" />
    <rect x="26" y="26" width="32" height="32" rx="3" fill="#2C1A0E" />
    <rect x="130" y="14" width="56" height="56" rx="6" fill="none" stroke="#2C1A0E" strokeWidth="5" />
    <rect x="142" y="26" width="32" height="32" rx="3" fill="#2C1A0E" />
    <rect x="14" y="130" width="56" height="56" rx="6" fill="none" stroke="#2C1A0E" strokeWidth="5" />
    <rect x="26" y="142" width="32" height="32" rx="3" fill="#2C1A0E" />
    {[[84,14],[98,14],[112,14],[84,28],[112,28],[84,42],[98,42],[112,42],[84,56],[112,56],[84,70],[98,70],[112,70],[14,84],[28,84],[42,84],[56,84],[84,84],[98,84],[112,84],[126,84],[140,84],[154,84],[168,84],[14,98],[42,98],[70,98],[98,98],[126,98],[154,98],[14,112],[28,112],[56,112],[70,112],[84,112],[112,112],[140,112],[168,112],[28,126],[42,126],[70,126],[84,126],[126,126],[154,126],[14,140],[42,140],[56,140],[98,140],[112,140],[140,140],[168,140],[14,154],[28,154],[70,154],[84,154],[126,154],[140,154],[154,154],[42,168],[56,168],[70,168],[98,168],[112,168],[140,168],[168,168]].map(([x,y],i)=>(
      <rect key={i} x={x} y={y} width="10" height="10" rx="1.5" fill="#2C1A0E" />
    ))}
    <rect x="88" y="88" width="24" height="24" rx="4" fill="#C8963E" />
    <text x="100" y="104" textAnchor="middle" fontSize="14" fill="#2C1A0E" fontWeight="bold">☕</text>
  </svg>
);

export default function QRMenu() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section id="qr-menu" className="py-24 px-4 bg-beige overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-espresso via-brown-dark to-espresso shadow-warm-lg"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 p-10 md:p-16">
            <div className="text-center lg:text-left max-w-xl">
              <div className="flex items-center gap-3 justify-center lg:justify-start mb-4">
                <FiSmartphone className="text-gold text-3xl" />
                <p className="section-tag">Digital Menu</p>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-5 leading-tight">
                Scan to Explore<br /><span className="gradient-text">Our Full Menu</span>
              </h2>
              <p className="text-cream/65 text-lg leading-relaxed mb-8">
                Skip the wait — scan our QR code with your smartphone camera to instantly access our complete digital menu with photos and real-time availability.
              </p>
              <div className="space-y-4">
                {[['01','Open your smartphone camera app'],['02','Point at the QR code'],['03','Tap the link and browse our menu']].map(([step,text])=>(
                  <div key={step} className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center text-gold font-bold text-sm flex-shrink-0">{step}</span>
                    <span className="text-cream/70">{text}</span>
                  </div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.8, type: 'spring' }}
              className="flex-shrink-0"
            >
              <div className="relative">
                <div className="absolute inset-0 rounded-2xl bg-gold/20 blur-2xl scale-110 pointer-events-none" />
                <div className="relative bg-cream p-5 rounded-2xl shadow-gold w-56 h-56 md:w-64 md:h-64">
                  <QRPlaceholder />
                </div>
                <div className="mt-4 text-center">
                  <div className="flex items-center justify-center gap-2 text-gold">
                    <GiCoffeeCup className="text-xl" />
                    <span className="font-semibold text-sm tracking-wide">Scan Me</span>
                    <GiCoffeeCup className="text-xl" />
                  </div>
                  <p className="text-cream/50 text-xs mt-1">Brew &amp; Bloom Digital Menu</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
