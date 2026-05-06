import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from 'react-icons/fa';

const reviews = [
  {
    id: 1,
    name: 'Ananya Sharma',
    role: 'Food Blogger',
    rating: 5,
    review: 'Absolutely stunning cafe! The Gold Latte is everything Instagram promised — and it tastes even better than it looks. The ambience is warm and the staff is incredibly attentive. My new favorite spot in the city!',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&q=80',
    date: 'March 2024',
  },
  {
    id: 2,
    name: 'Rohan Mehta',
    role: 'Coffee Enthusiast',
    rating: 5,
    review: 'As someone who\'s particular about espresso, I\'m genuinely impressed. The Classic Espresso here rivals anything I\'ve had in Milan. The in-house roasted beans make all the difference. Five stars isn\'t enough!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    date: 'February 2024',
  },
  {
    id: 3,
    name: 'Priya Nair',
    role: 'Interior Designer',
    rating: 5,
    review: 'I\'ve been here over 20 times and it never gets old. The interior design is perfection — every corner is thoughtfully curated. The Bloom Sunrise Bowl is my go-to healthy indulgence. Highly recommend!',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    date: 'January 2024',
  },
  {
    id: 4,
    name: 'Karthik Iyer',
    role: 'Remote Worker',
    rating: 5,
    review: 'The perfect work-from-cafe spot. Fast Wi-Fi, comfortable seating, great playlist, and the best filter coffee in town. The staff never rushes you even during peak hours. A true gem!',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    date: 'April 2024',
  },
  {
    id: 5,
    name: 'Sneha Kulkarni',
    role: 'Pastry Chef',
    rating: 5,
    review: 'As a pastry chef, I\'m critical of desserts. The Tiramisu here is exceptional — just the right coffee punch and mascarpone creaminess. The Dark Choco Lava Cake is divine. These folks know their craft!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
    date: 'March 2024',
  },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5 mb-3">
    {Array.from({ length: 5 }).map((_, i) => (
      <FaStar key={i} className={i < rating ? 'text-gold' : 'text-cream/20'} />
    ))}
  </div>
);

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const autoRef = useRef(null);

  const prev = () => setCurrent((c) => (c - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((c) => (c + 1) % reviews.length);

  useEffect(() => {
    autoRef.current = setInterval(next, 5000);
    return () => clearInterval(autoRef.current);
  }, []);

  return (
    <section id="reviews" className="py-24 px-4 bg-espresso overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="section-tag mb-3">What People Say</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream heading-underline">
            Guest Reviews
          </h2>
          <p className="text-cream/50 mt-8 max-w-lg mx-auto">
            Don't just take our word for it — hear from our wonderful guests.
          </p>
        </motion.div>

        {/* Main Featured Review */}
        <div className="max-w-3xl mx-auto mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative bg-white/5 border border-white/10 rounded-3xl p-10 text-center"
            >
              <FaQuoteLeft className="text-gold/20 text-7xl absolute top-6 left-6" />

              <div className="relative z-10">
                <img
                  src={reviews[current].avatar}
                  alt={reviews[current].name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-2 border-gold/40"
                  loading="lazy"
                />
                <StarRating rating={reviews[current].rating} />
                <p className="text-cream/80 text-lg md:text-xl leading-relaxed mb-6 italic font-light">
                  "{reviews[current].review}"
                </p>
                <h3 className="font-serif text-xl font-bold text-cream">{reviews[current].name}</h3>
                <p className="text-gold text-sm">{reviews[current].role}</p>
                <p className="text-cream/30 text-xs mt-1">{reviews[current].date}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mb-10">
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={prev}
            className="w-12 h-12 rounded-full border border-white/20 hover:border-gold/60 hover:bg-gold/10 text-cream flex items-center justify-center transition-all duration-300"
            aria-label="Previous review"
          >
            <FaChevronLeft />
          </motion.button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${i === current ? 'bg-gold w-8 h-2' : 'bg-white/20 w-2 h-2'}`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={next}
            className="w-12 h-12 rounded-full border border-white/20 hover:border-gold/60 hover:bg-gold/10 text-cream flex items-center justify-center transition-all duration-300"
            aria-label="Next review"
          >
            <FaChevronRight />
          </motion.button>
        </div>

        {/* Mini review cards row */}
        <div className="hidden md:grid grid-cols-5 gap-4">
          {reviews.map((r, i) => (
            <motion.button
              key={r.id}
              onClick={() => setCurrent(i)}
              whileHover={{ y: -4 }}
              className={`text-left p-4 rounded-2xl border transition-all duration-300 ${
                i === current
                  ? 'border-gold/50 bg-gold/10'
                  : 'border-white/10 bg-white/5 hover:border-gold/20'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <img src={r.avatar} alt={r.name} className="w-9 h-9 rounded-full object-cover border border-gold/20" loading="lazy" />
                <div>
                  <p className="text-cream text-xs font-semibold">{r.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({length: 5}).map((_,si)=>(
                      <FaStar key={si} className={si < r.rating ? 'text-gold text-xs' : 'text-white/10 text-xs'} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-cream/40 text-xs leading-relaxed line-clamp-2">"{r.review}"</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
