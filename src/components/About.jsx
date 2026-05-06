import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GiCoffeeBeans, GiCoffeeCup, GiWheat } from 'react-icons/gi';
import { FaLeaf, FaHeart, FaStar } from 'react-icons/fa';

const features = [
  {
    icon: <GiCoffeeBeans className="text-4xl text-gold" />,
    title: 'Handcrafted Coffee',
    desc: 'Every cup is a masterpiece — brewed with precision, passion, and premium single-origin beans.',
  },
  {
    icon: <FaLeaf className="text-4xl text-gold" />,
    title: 'Fresh Ingredients',
    desc: 'We source only the finest seasonal, organic ingredients for every plate and cup we serve.',
  },
  {
    icon: <FaHeart className="text-4xl text-gold" />,
    title: 'Made with Love',
    desc: 'From our kitchen to your table — every dish is prepared with genuine care and culinary artistry.',
  },
  {
    icon: <FaStar className="text-4xl text-gold" />,
    title: 'Premium Experience',
    desc: 'A cozy, Instagram-worthy ambience designed to make every visit an unforgettable memory.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const [imgRef, imgInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="bg-cream py-24 px-4 md:px-8 lg:px-16 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">Our Story</p>
          <h2 className="section-title heading-underline">
            More Than Just a Cafe
          </h2>
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Image Side */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -60 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-warm-lg">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=700&q=80"
                alt="Brew & Bloom Cafe interior — cozy and premium ambience"
                className="w-full h-96 lg:h-[520px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
              className="absolute -bottom-6 -right-6 bg-gold rounded-2xl p-5 shadow-gold"
            >
              <p className="font-display text-4xl font-bold text-espresso">8+</p>
              <p className="text-espresso text-sm font-semibold">Years of</p>
              <p className="text-espresso text-sm font-semibold">Excellence</p>
            </motion.div>

            {/* Small accent image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={imgInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="absolute -top-6 -left-6 w-36 h-36 rounded-2xl overflow-hidden shadow-warm border-4 border-cream hidden md:block"
            >
              <img
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&q=80"
                alt="Fresh coffee being brewed"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.p variants={itemVariants} className="text-gold font-semibold tracking-widest uppercase text-sm mb-3">
              Est. 2018 · Hometown Pride
            </motion.p>
            <motion.h2 variants={itemVariants} className="font-serif text-4xl md:text-5xl font-bold text-espresso leading-tight mb-6">
              Where Every Cup Tells a Story
            </motion.h2>
            <motion.p variants={itemVariants} className="text-brown/80 text-lg leading-relaxed mb-4">
              Brew &amp; Bloom was born from a simple dream — to create a space where great coffee meets warm conversations. Tucked in the heart of the city, our cafe is a sanctuary for coffee lovers, food enthusiasts, and dreamers alike.
            </motion.p>
            <motion.p variants={itemVariants} className="text-brown/70 leading-relaxed mb-8">
              We believe that a great cup of coffee has the power to transform your morning, inspire your afternoon, and warm your evening. That's why we obsess over every detail — from bean selection to the final pour.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-6">
              {[
                { num: '500+', label: 'Daily Cups' },
                { num: '50+', label: 'Menu Items' },
                { num: '10K+', label: 'Happy Guests' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-4xl font-bold text-gold">{stat.num}</p>
                  <p className="text-brown/70 text-sm font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={itemVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-beige/60 rounded-2xl p-6 text-center border border-gold/10 shadow-warm transition-all duration-300 hover:shadow-warm-lg hover:border-gold/30"
            >
              <div className="mb-4 flex justify-center">{f.icon}</div>
              <h3 className="font-serif text-lg font-bold text-espresso mb-2">{f.title}</h3>
              <p className="text-brown/70 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
