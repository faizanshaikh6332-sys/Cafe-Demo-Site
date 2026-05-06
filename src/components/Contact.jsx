import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMapPin, FiClock, FiPhone, FiMail, FiSend, FiMessageCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const contactInfo = [
  {
    icon: <FiMapPin className="text-gold text-xl" />,
    title: 'Find Us',
    lines: ['12, Blossom Lane, MG Road', 'Bangalore — 560001, Karnataka'],
  },
  {
    icon: <FiClock className="text-gold text-xl" />,
    title: 'Opening Hours',
    lines: ['Mon–Fri: 7:00 AM – 10:00 PM', 'Sat–Sun: 8:00 AM – 11:00 PM'],
  },
  {
    icon: <FiPhone className="text-gold text-xl" />,
    title: 'Call Us',
    lines: ['+91 99609 69658', 'Available during working hours'],
  },
  {
    icon: <FiMail className="text-gold text-xl" />,
    title: 'Email Us',
    lines: ['hello@brewandbloom.in', 'We reply within 24 hours'],
  },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 lg:px-16 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">Get In Touch</p>
          <h2 className="section-title heading-underline">Contact Us</h2>
          <p className="text-brown/60 mt-8 max-w-lg mx-auto">
            We'd love to hear from you. Drop by, call, or send us a message.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left — Info + Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {contactInfo.map((info) => (
                <div
                  key={info.title}
                  className="bg-beige/60 rounded-2xl p-5 border border-gold/10 hover:border-gold/30 transition-all duration-300 hover:shadow-warm"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                      {info.icon}
                    </div>
                    <h3 className="font-serif font-bold text-espresso">{info.title}</h3>
                  </div>
                  {info.lines.map((line, i) => (
                    <p key={i} className={`text-sm ${i === 0 ? 'text-brown font-medium' : 'text-brown/60'}`}>{line}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <motion.a
                href="tel:+919960969658"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-3 bg-espresso text-cream px-6 py-3.5 rounded-xl font-semibold flex-1 shadow-warm hover:shadow-warm-lg transition-all duration-300"
                id="contact-call-btn"
              >
                <FiPhone className="text-gold" />
                Call Us Now
              </motion.a>
              <motion.a
                href="https://wa.me/919960969658?text=Hi%20Brew%20%26%20Bloom!%20I'd%20like%20to%20make%20a%20reservation."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3.5 rounded-xl font-semibold flex-1 shadow-warm hover:shadow-warm-lg transition-all duration-300"
                id="contact-whatsapp-btn"
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp Us
              </motion.a>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-warm border border-gold/10 h-56">
              <iframe
                title="Brew & Bloom Cafe Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9935573490583!2d77.59456!3d12.97194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sMG%20Road%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1620000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Right — Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-espresso rounded-3xl p-8 md:p-10 shadow-warm-lg">
              <div className="flex items-center gap-3 mb-8">
                <FiMessageCircle className="text-gold text-2xl" />
                <h3 className="font-serif text-2xl font-bold text-cream">Send a Message</h3>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-6xl mb-4">☕</div>
                  <h4 className="font-serif text-2xl font-bold text-cream mb-2">Message Sent!</h4>
                  <p className="text-cream/60">Thank you for reaching out. We'll get back to you over a warm cup of coffee!</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-cream/70 text-sm mb-1.5 font-medium">Your Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Ananya Sharma"
                        className="w-full bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-4 py-3 text-cream placeholder-cream/30 outline-none transition-colors text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-cream/70 text-sm mb-1.5 font-medium">Phone Number</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 99609 69658"
                        className="w-full bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-4 py-3 text-cream placeholder-cream/30 outline-none transition-colors text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-cream/70 text-sm mb-1.5 font-medium">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="hello@email.com"
                      className="w-full bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-4 py-3 text-cream placeholder-cream/30 outline-none transition-colors text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-cream/70 text-sm mb-1.5 font-medium">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your reservation, feedback, or just say hi..."
                      className="w-full bg-white/5 border border-white/10 focus:border-gold/60 rounded-xl px-4 py-3 text-cream placeholder-cream/30 outline-none transition-colors text-sm resize-none"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    id="contact-submit-btn"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full btn-gold flex items-center justify-center gap-3 text-base"
                  >
                    <FiSend />
                    Send Message
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
