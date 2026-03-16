import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import TextReveal from '../components/TextReveal'

export default function ReceptionSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center py-24 px-6 overflow-hidden"
      id="reception"
      style={{
        background: 'linear-gradient(180deg, #FFF8E7 0%, #F7E7CE 50%, #FFF8E7 100%)',
      }}
    >
      {/* Decorative radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
        }}
      />

      <motion.div
        style={{ opacity, scale }}
        className="max-w-4xl mx-auto w-full relative z-10"
      >
        <TextReveal className="text-center mb-12 md:mb-16">
          <p className="font-body text-gold-dark tracking-[0.3em] uppercase text-xs md:text-sm mb-4">
            Evening Celebration
          </p>
          <h2 className="font-heading text-maroon text-3xl md:text-5xl">
            Reception
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="w-12 h-px bg-gold/30" />
            <span className="text-gold/50">✦</span>
            <div className="w-12 h-px bg-gold/30" />
          </div>
        </TextReveal>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-xl mx-auto"
        >
          <div
            className="relative rounded-3xl p-10 md:p-14 text-center overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.7), rgba(247, 231, 206, 0.4))',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(212, 175, 55, 0.25)',
              boxShadow: '0 20px 50px rgba(90, 15, 28, 0.08)',
            }}
          >
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-gold/20 rounded-tl-xl" />
            <div className="absolute top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-gold/20 rounded-tr-xl" />
            <div className="absolute bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-gold/20 rounded-bl-xl" />
            <div className="absolute bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-gold/20 rounded-br-xl" />

            <div className="relative">
              {/* Calendar icon */}
              <div className="flex justify-center mb-8">
                <div className="p-4 rounded-full bg-gold/10 border border-gold/20">
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-gold">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <p className="text-gold-dark text-xs tracking-[0.3em] uppercase font-body mb-2">Date</p>
                  <h3 className="font-heading text-maroon text-xl md:text-xl">
                    Thursday, 2nd April 2026
                  </h3>
                </div>

                <div className="w-12 h-px bg-gold/30 mx-auto" />

                <div>
                  <p className="text-gold-dark text-xs tracking-[0.3em] uppercase font-body mb-2">Time</p>
                  <h3 className="font-heading text-maroon text-xl md:text-xl">
                    7:00 PM onwards
                  </h3>
                </div>

                <div className="w-12 h-px bg-gold/30 mx-auto" />

                <div>
                  <p className="text-gold-dark text-xs tracking-[0.3em] uppercase font-body mb-2">Venue</p>
                  <h3 className="font-heading text-maroon text-xl md:text-xl mb-2">
                    Abhinand Grand
                  </h3>
                  <p className="text-maroon/60 text-sm font-body px-4">
                    Saibaba Nagar, Bandlaguda Jagir, Hyderabad
                  </p>
                </div>
              </div>

              {/* Get Directions button */}
              <motion.a
                href="https://www.google.com/maps/search/Abhinand+Grand+Saibaba+Nagar+Bandlaguda+Jagir"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(212, 175, 55, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-1.5 mt-12 px-8 py-3.5 rounded-full font-body text-xs tracking-wider uppercase transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #D4AF37, #B8960F)',
                  color: '#3D0A13',
                  boxShadow: '0 5px 20px rgba(212, 175, 55, 0.3)',
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Get Directions
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
