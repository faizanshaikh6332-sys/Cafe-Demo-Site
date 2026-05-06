import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const categories = ['Coffee', 'Tea', 'Cold Beverages', 'Snacks', 'Desserts', 'Signature Specials'];

const menuItems = {
  Coffee: [
    {
      name: 'Classic Espresso',
      desc: 'Double shot of rich, intense espresso with a velvety crema.',
      price: '₹120',
      img: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80',
      tag: 'Best Seller',
    },
    {
      name: 'Cappuccino',
      desc: 'Equal parts espresso, steamed milk, and silky foam.',
      price: '₹160',
      img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80',
      tag: null,
    },
    {
      name: 'Caramel Latte',
      desc: 'Smooth espresso with steamed milk and house caramel drizzle.',
      price: '₹195',
      img: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=400&q=80',
      tag: 'Popular',
    },
    {
      name: 'Filter Coffee',
      desc: 'Traditional South Indian decoction with frothed milk — pure bliss.',
      price: '₹90',
      img: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80',
      tag: 'Local Fav',
    },
    {
      name: 'Flat White',
      desc: 'Double ristretto with microfoam milk — bold and velvety.',
      price: '₹175',
      img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80',
      tag: null,
    },
    {
      name: 'Mocha Bliss',
      desc: 'Espresso, dark chocolate, and steamed milk — a chocolatey dream.',
      price: '₹200',
      img: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&q=80',
      tag: 'Chef\'s Pick',
    },
  ],
  Tea: [
    {
      name: 'Masala Chai',
      desc: 'Spiced Indian tea with ginger, cardamom, and cinnamon.',
      price: '₹80',
      img: 'https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?w=400&q=80',
      tag: 'Classic',
    },
    {
      name: 'Matcha Latte',
      desc: 'Premium ceremonial grade matcha with steamed oat milk.',
      price: '₹210',
      img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&q=80',
      tag: 'Trending',
    },
    {
      name: 'Earl Grey',
      desc: 'Fragrant bergamot-infused black tea served hot or iced.',
      price: '₹130',
      img: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&q=80',
      tag: null,
    },
    {
      name: 'Chamomile Honey',
      desc: 'Soothing chamomile blossoms with pure honey — perfect evening brew.',
      price: '₹150',
      img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
      tag: null,
    },
  ],
  'Cold Beverages': [
    {
      name: 'Cold Brew',
      desc: '18-hour steeped cold brew served over ice — smooth and bold.',
      price: '₹220',
      img: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&q=80',
      tag: 'Summer Hit',
    },
    {
      name: 'Iced Caramel Macchiato',
      desc: 'Layered espresso, cold milk, and caramel syrup over ice.',
      price: '₹230',
      img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80',
      tag: 'Popular',
    },
    {
      name: 'Mango Passion Cooler',
      desc: 'Fresh mango, passion fruit syrup, lemon, and soda — tropical bliss.',
      price: '₹170',
      img: 'https://images.unsplash.com/photo-1582641751553-7ea4c0f52ec7?w=400&q=80',
      tag: null,
    },
    {
      name: 'Oreo Milkshake',
      desc: 'Thick and creamy milkshake blended with Oreo cookies and cream.',
      price: '₹190',
      img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
      tag: null,
    },
  ],
  Snacks: [
    {
      name: 'Avocado Toast',
      desc: 'Sourdough toast with smashed avocado, cherry tomatoes, and microgreens.',
      price: '₹220',
      img: 'https://images.unsplash.com/photo-1603046891744-1f6042536da7?w=400&q=80',
      tag: 'Healthy',
    },
    {
      name: 'Butter Croissant',
      desc: 'Flaky, golden-baked buttery croissant — fresh from the oven daily.',
      price: '₹120',
      img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80',
      tag: 'Fresh Daily',
    },
    {
      name: 'Loaded Nachos',
      desc: 'Crispy nachos with cheese sauce, jalapeños, salsa, and sour cream.',
      price: '₹250',
      img: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&q=80',
      tag: null,
    },
    {
      name: 'Cafe Club Sandwich',
      desc: 'Triple-decker sandwich with grilled chicken, cheese, and house sauce.',
      price: '₹280',
      img: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80',
      tag: 'Best Seller',
    },
  ],
  Desserts: [
    {
      name: 'Tiramisu',
      desc: 'Classic Italian tiramisu with mascarpone, espresso, and cocoa.',
      price: '₹260',
      img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80',
      tag: 'Chef\'s Special',
    },
    {
      name: 'Belgian Waffle',
      desc: 'Crispy golden waffle with fresh berries, whipped cream, and maple syrup.',
      price: '₹240',
      img: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&q=80',
      tag: 'Popular',
    },
    {
      name: 'Dark Choco Lava Cake',
      desc: 'Warm molten chocolate cake with a gooey heart — served with vanilla ice cream.',
      price: '₹280',
      img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80',
      tag: 'Must Try',
    },
    {
      name: 'New York Cheesecake',
      desc: 'Creamy, velvety cheesecake on a buttery graham cracker crust.',
      price: '₹250',
      img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&q=80',
      tag: null,
    },
  ],
  'Signature Specials': [
    {
      name: 'Bloom Sunrise Bowl',
      desc: 'Açaí bowl with granola, fresh fruits, honey drizzle, and coconut flakes.',
      price: '₹310',
      img: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&q=80',
      tag: 'House Special',
    },
    {
      name: 'Espresso Martini',
      desc: 'Our signature mocktail — espresso, vanilla, cream, topped with coffee foam.',
      price: '₹290',
      img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80',
      tag: 'Signature',
    },
    {
      name: 'Truffle Mushroom Toast',
      desc: 'Artisan sourdough with sautéed wild mushrooms, truffle oil, and poached egg.',
      price: '₹340',
      img: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80',
      tag: 'Chef\'s Pick',
    },
    {
      name: 'Gold Latte',
      desc: 'Our most Instagrammed drink — turmeric-espresso latte with edible gold leaf.',
      price: '₹320',
      img: 'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=400&q=80',
      tag: '⭐ Viral',
    },
  ],
};

const tagColors = {
  'Best Seller': 'bg-gold text-espresso',
  Popular: 'bg-brown text-cream',
  'Chef\'s Pick': 'bg-mocha text-cream',
  'Chef\'s Special': 'bg-mocha text-cream',
  'Local Fav': 'bg-brown-light text-cream',
  Classic: 'bg-beige text-brown',
  Trending: 'bg-espresso text-cream',
  'Summer Hit': 'bg-gold-light text-espresso',
  'Healthy': 'bg-green-700 text-cream',
  'Fresh Daily': 'bg-gold text-espresso',
  'Must Try': 'bg-red-700 text-cream',
  'House Special': 'bg-gold text-espresso',
  Signature: 'bg-espresso text-gold',
  '⭐ Viral': 'bg-gold text-espresso',
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Coffee');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const items = menuItems[activeCategory];

  return (
    <section id="menu" className="py-24 px-4 md:px-8 lg:px-16 bg-espresso">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p className="section-tag mb-3">Explore Our Offerings</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cream heading-underline">
            Our Menu
          </h2>
          <p className="text-cream/60 mt-8 max-w-xl mx-auto text-lg">
            Crafted with care, served with love. Every item tells a story of quality and passion.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              id={`menu-tab-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setActiveCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gold text-espresso shadow-gold'
                  : 'bg-white/10 text-cream/70 hover:bg-white/20 hover:text-cream border border-white/10'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {items.map((item, i) => (
              <motion.div
                key={item.name}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
                style={{
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  border: '1px solid rgba(200,150,62,0.15)',
                  background: 'rgba(28,14,6,0.85)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  transition: 'border-color 0.3s',
                }}
                className="group cursor-pointer"
              >
                {/* Card Image */}
                <div className="relative overflow-hidden h-52">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  {/* bottom fade so image blends into card body */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c0e06] via-[#1c0e06]/10 to-transparent" />

                  {/* Tag */}
                  {item.tag && (
                    <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${tagColors[item.tag] || 'bg-gold text-espresso'}`}>
                      {item.tag}
                    </span>
                  )}

                  {/* Price Badge */}
                  <div className="absolute bottom-3 right-3 bg-gold text-espresso font-bold text-sm px-3 py-1 rounded-full shadow-md">
                    {item.price}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5" style={{ background: '#1c0e06' }}>
                  <h3
                    className="font-serif text-lg font-bold mb-0"
                    style={{ color: '#FAF3E0' }}
                  >
                    {item.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View Full Menu CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#qr-menu"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('qr-menu')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-gold/80 hover:text-gold text-sm font-semibold tracking-wide transition-colors border-b border-gold/30 hover:border-gold pb-0.5"
          >
            Scan QR for Full Digital Menu →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
