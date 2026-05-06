import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GiCoffeeBeans, GiCoffeeCup } from 'react-icons/gi';
import { FaLeaf, FaStar, FaBolt, FaCamera } from 'react-icons/fa';
import { MdOutlineChair } from 'react-icons/md';

const reasons = [
  {
    icon: <GiCoffeeBeans className="text-5xl text-gold" />,
    title: 'Freshly Brewed Coffee',
    desc: 'Single-origin beans roasted in-house daily. Every shot pulled with precision for peak flavor.',
    id: 'why-coffee',
  },
  {
    icon: <MdOutlineChair className="text-5xl text-gold" />,
    title: 'Cozy Ambience',
    desc: "Warm lighting, plush seating, and curated music — a sanctuary you'll never want to leave.",
    id: 'why-ambience',
  },
  {
    icon: <FaLeaf className="text-5xl text-gold" />,
    title: 'Handcrafted Food',
    desc: 'Every dish made from scratch with seasonal, locally-sourced ingredients. No shortcuts.',
    id: 'why-food',
  },
  {
    icon: <FaBolt className="text-5xl text-gold" />,
    title: 'Quick Service',
    desc: 'We respect your time. Fast, efficient service without ever compromising on quality.',
    id: 'why-service',
  },
  {
    icon: <FaCamera className="text-5xl text-gold" />,
    title: 'Instagram-worthy',
    desc: 'Every corner of our cafe is designed to be picture-perfect. Bring your best angles!',
    id: 'why-aesthetic',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function WhyChooseUs() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="py-24 px-4 md:px-8 lg:px-16 bg-beige overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">Why We&apos;re Different</p>
          <h2 className="section-title heading-underline">Why Choose Us</h2>
          <p className="text-brown/60 mt-8 max-w-xl mx-auto text-lg">
            We don&apos;t just serve coffee — we craft experiences that keep you coming back.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        >
          {reasons.map((r) => (
            <motion.div
              key={r.id}
              id={r.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative bg-cream rounded-2xl p-7 text-center border border-gold/10 shadow-warm group hover:shadow-warm-lg hover:border-gold/30 transition-all duration-300 overflow-hidden"
            >
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

              <div className="relative z-10">
                <motion.div
                  className="mb-5 flex justify-center"
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {r.icon}
                </motion.div>
                <h3 className="font-serif text-lg font-bold text-espresso mb-3">{r.title}</h3>
                <p className="text-brown/65 text-sm leading-relaxed">{r.desc}</p>
              </div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-espresso text-cream px-8 py-4 rounded-2xl shadow-warm-lg">
            <GiCoffeeCup className="text-gold text-2xl" />
            <span className="font-serif text-lg font-semibold">
              Trusted by <span className="text-gold">10,000+</span> coffee lovers across the city
            </span>
            <GiCoffeeCup className="text-gold text-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
