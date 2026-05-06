import React from 'react';
import { motion } from 'framer-motion';
import { GiCoffeeCup } from 'react-icons/gi';
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';
import { FiMapPin, FiPhone, FiMail, FiArrowUp } from 'react-icons/fi';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: <FaInstagram />, href: '#', label: 'Instagram', color: 'hover:text-pink-400' },
  { icon: <FaFacebookF />, href: '#', label: 'Facebook', color: 'hover:text-blue-400' },
  { icon: <FaTwitter />, href: '#', label: 'Twitter', color: 'hover:text-sky-400' },
  { icon: <FaYoutube />, href: '#', label: 'YouTube', color: 'hover:text-red-400' },
];

const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream relative overflow-hidden">
      {/* Decorative top gradient line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Background circles */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-gold/3 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold/3 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 lg:px-16 pt-16 pb-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <GiCoffeeCup className="text-gold text-3xl" />
              <div>
                <span className="font-serif text-xl font-bold text-cream">Brew &amp; Bloom</span>
                <p className="text-gold text-xs tracking-widest uppercase">Cafe</p>
              </div>
            </div>
            <p className="text-cream/55 text-sm leading-relaxed mb-6">
              A premium cafe experience in the heart of the city. Crafting memories one cup at a time since 2018.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={s.label}
                  className={`w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cream/60 transition-all duration-300 ${s.color} hover:border-current`}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-cream mb-5">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-cream/55 hover:text-gold text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-gold/40 group-hover:bg-gold rounded-full transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-bold text-cream mb-5">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="text-gold mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-cream/55 text-sm">12, Blossom Lane, MG Road</p>
                  <p className="text-cream/55 text-sm">Bangalore — 560001</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="text-gold flex-shrink-0" />
                <a href="tel:+919960969658" className="text-cream/55 hover:text-gold text-sm transition-colors">
                  +91 99609 69658
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="text-gold flex-shrink-0" />
                <a href="mailto:hello@brewandbloom.in" className="text-cream/55 hover:text-gold text-sm transition-colors">
                  hello@brewandbloom.in
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-lg font-bold text-cream mb-5">Opening Hours</h3>
            <ul className="space-y-3">
              {[
                { day: 'Monday – Friday', time: '7:00 AM – 10:00 PM' },
                { day: 'Saturday', time: '8:00 AM – 11:00 PM' },
                { day: 'Sunday', time: '8:00 AM – 11:00 PM' },
                { day: 'Public Holidays', time: '9:00 AM – 9:00 PM' },
              ].map((h) => (
                <li key={h.day} className="flex justify-between text-sm gap-4">
                  <span className="text-cream/55">{h.day}</span>
                  <span className="text-gold font-medium text-right">{h.time}</span>
                </li>
              ))}
            </ul>

            {/* Newsletter hint */}
            <div className="mt-6 p-4 rounded-xl bg-gold/10 border border-gold/20">
              <p className="text-gold text-xs font-semibold uppercase tracking-wide mb-1">Currently Open ✦</p>
              <p className="text-cream/50 text-xs">Walk-ins welcome. Reservations preferred on weekends.</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/10 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-cream/40 text-sm text-center sm:text-left">
            © {new Date().getFullYear()} Brew &amp; Bloom Cafe. All rights reserved.
          </p>
          <p className="text-cream/30 text-xs">
            Best cafe in Bangalore · Premium coffee shop · Cozy cafe
          </p>

          {/* Back to Top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 hover:bg-gold hover:border-gold flex items-center justify-center text-gold hover:text-espresso transition-all duration-300"
          >
            <FiArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
