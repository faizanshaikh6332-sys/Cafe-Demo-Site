import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from 'framer-motion';

/**
 * CINEMATIC SCROLL-EXPANSION HERO — v3
 *
 * Architecture:
 * ┌─ section (230vh, scroll container) ─────────────────────────┐
 * │  ┌─ sticky (100vh, viewport-locked) ──────────────────────┐  │
 * │  │  [1] Background image (parallax)                        │  │
 * │  │  [2] Hero text (z-20, fades out on scroll)             │  │
 * │  │  [3] Video card (z-10, scale 0.36→1, radius 20→0)     │  │
 * │  └────────────────────────────────────────────────────────┘  │
 * └──────────────────────────────────────────────────────────────┘
 *
 * The video card STARTS small (36% scale, with a warm drop-shadow border)
 * so it clearly looks like a "floating card" in the center of the screen.
 * As the user scrolls, it grows to fill the full viewport.
 *
 * Text is layered ABOVE the video card (z-20 vs z-10) so it renders
 * on top cleanly in the initial state and fades out while the video expands.
 */
export default function Hero() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 18,
    restDelta: 0.001,
  });

  // ── Video card: small centered card → full bleed ──────────────
  // Start at 0.36 (36% of viewport) — clearly a "card"
  // Range tightened to [0, 0.55] so expansion completes fast
  const videoScale = useTransform(smooth, [0, 0.55], [0.36, 1.0]);
  // Border radius: prominent → 0
  const videoRadius = useTransform(smooth, [0, 0.55], [20, 0]);
  // Card drop shadow fades as it fills the screen
  const videoShadow = useTransform(
    smooth,
    [0, 0.35],
    [
      '0 32px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(200,150,62,0.25)',
      '0 0px 0px rgba(0,0,0,0)',
    ]
  );

  // ── Text: fades out early so video can take over ──────────────
  const textOpacity = useTransform(smooth, [0, 0.18], [1, 0]);
  const textY = useTransform(smooth, [0, 0.18], [0, -50]);

  // ── Background parallax ────────────────────────────────────────
  const bgY = useTransform(smooth, [0, 1], ['0%', '20%']);

  // ── Video vignette dims on expand (let video breathe) ─────────
  const vignetteOpacity = useTransform(smooth, [0, 0.55], [0.55, 0.2]);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      style={{ height: '130vh', position: 'relative' }}
    >
      {/* ═══════════════════════════════════════
          STICKY VIEWPORT PANEL
          ═══════════════════════════════════════ */}
      <div
        className="sticky top-0 w-full overflow-hidden"
        style={{ height: '100vh' }}
      >

        {/* ── 1. BACKGROUND IMAGE (behind everything) ── */}
        <motion.div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            y: bgY,
            height: '130%',
            top: '-15%',
            zIndex: 0,
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: "url('/cafe-bg.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          {/* Dark tint so background doesn't compete with text */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(16, 8, 3, 0.60)',
            }}
          />
        </motion.div>

        {/* ── 2. VIDEO CARD (z-10, scale animates) ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
          }}
        >
          <motion.div
            style={{
              width: '100%',
              height: '100%',
              scale: videoScale,
              borderRadius: videoRadius,
              boxShadow: videoShadow,
              overflow: 'hidden',
              position: 'relative',
              willChange: 'transform, border-radius',
            }}
          >
            {/* The cafe video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/cafe-bg.jpg"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            >
              <source src="/cafe-video.mp4" type="video/mp4" />
            </video>

            {/* Cinematic gradient vignette over video */}
            <motion.div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                opacity: vignetteOpacity,
                background:
                  'linear-gradient(to top, rgba(20,10,4,0.90) 0%, rgba(20,10,4,0.1) 40%, rgba(20,10,4,0.45) 100%)',
                pointerEvents: 'none',
              }}
            />
          </motion.div>
        </div>

        {/* ── 3. HERO TEXT (z-20, above video card) ── */}
        <motion.div
          style={{
            opacity: textOpacity,
            y: textY,
            position: 'absolute',
            inset: 0,
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 1.25rem',
            pointerEvents: 'none',
          }}
        >
          {/* Tag */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            style={{
              color: 'rgba(200,150,62,0.9)',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
            }}
          >
            ✦ &nbsp;Est. 2018 · Premium Cafe&nbsp; ✦
          </motion.p>

          {/* H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700,
              fontSize: 'clamp(2.6rem, 7.5vw, 6rem)',
              lineHeight: 1.06,
              color: '#FAF3E0',
              marginBottom: '1.25rem',
            }}
          >
            A Premium
            <br />
            <span
              style={{
                fontStyle: 'italic',
                background:
                  'linear-gradient(120deg,#C8963E 0%,#e8c070 45%,#C8963E 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Cafe Experience
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.9 }}
            style={{
              color: 'rgba(250,243,224,0.68)',
              fontWeight: 300,
              fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
              lineHeight: 1.7,
              maxWidth: '32rem',
              marginBottom: '2.25rem',
            }}
          >
            Fresh coffee, handcrafted food, cozy ambience,
            <br className="hidden sm:block" />
            and unforgettable moments.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.75 }}
            style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '1rem',
              flexWrap: 'wrap',
              justifyContent: 'center',
              pointerEvents: 'auto',
            }}
          >
            <motion.a
              id="hero-view-menu-btn"
              href="#menu"
              onClick={scrollTo('menu')}
              whileHover={{ scale: 1.07, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="btn-gold"
              style={{ fontSize: '0.95rem', minWidth: '148px', textAlign: 'center' }}
            >
              View Menu
            </motion.a>
            <motion.a
              id="hero-visit-cafe-btn"
              href="#contact"
              onClick={scrollTo('contact')}
              whileHover={{ scale: 1.07, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="btn-outline"
              style={{ fontSize: '0.95rem', minWidth: '148px', textAlign: 'center' }}
            >
              Visit Cafe
            </motion.a>
          </motion.div>

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
            style={{
              position: 'absolute',
              bottom: '2.5rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.4rem',
            }}
          >
            <span
              style={{
                color: 'rgba(250,243,224,0.38)',
                fontSize: '0.62rem',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
              }}
            >
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              style={{
                width: 1.5,
                height: 42,
                background: 'linear-gradient(to bottom, #C8963E, transparent)',
                borderRadius: 2,
              }}
            />
          </motion.div>
        </motion.div>

      </div>{/* end sticky */}
    </section>
  );
}
