import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import TextReveal from '../components/TextReveal'
import BrideImg from '../assets/Bride.png'
import GroomImg from '../assets/Groom.png'

export default function CoupleSection() {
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
      id="couple"
      style={{
        background: 'linear-gradient(180deg, #FFF8E7 0%, #F7E7CE 50%, #FFF8E7 100%)',
      }}
    >
      <motion.div
        style={{ opacity, scale }}
        className="max-w-6xl mx-auto w-full relative z-10"
      >
        {/* Decorative corner ornaments */}
        <div className="absolute top-8 left-8 w-20 h-20 border-t-2 border-l-2 border-gold/20 rounded-tl-lg" />
        <div className="absolute top-8 right-8 w-20 h-20 border-t-2 border-r-2 border-gold/20 rounded-tr-lg" />
        <div className="absolute bottom-8 left-8 w-20 h-20 border-b-2 border-l-2 border-gold/20 rounded-bl-lg" />
        <div className="absolute bottom-8 right-8 w-20 h-20 border-b-2 border-r-2 border-gold/20 rounded-br-lg" />

        {/* Top tagline */}
        <TextReveal className="text-center mb-16">
        </TextReveal>

        {/* Couple cards */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center"
          >
            <div className="relative w-56 h-56 md:w-72 md:h-72 mx-auto mb-8">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-gold/30 animate-spin" style={{ animationDuration: '20s' }} />
              <div className="absolute inset-2 rounded-full border border-gold/20" />
              {/* Photo */}
              <div className="absolute inset-4 rounded-full overflow-hidden bg-gradient-to-br from-maroon/10 to-gold/10">
                <img
                  src={GroomImg}
                  alt="Groom"
                  className="w-full h-full object-cover object-[center_15%] scale-[1.05] grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
            <h3 className="font-heading text-maroon text-2xl md:text-3xl mb-2">Chi. Sai Kiran</h3>
            <div className="w-16 h-px bg-gold mx-auto my-3" />
            <p className="text-maroon/60 text-sm font-body">
              S/o Smt. Akarapu Saritha<br />
              & Sri Akarapu Venkatesh
            </p>
          </motion.div>

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-center"
          >
            <div className="relative w-56 h-56 md:w-72 md:h-72 mx-auto mb-8">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-gold/30 animate-spin" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />
              <div className="absolute inset-2 rounded-full border border-gold/20" />
              {/* Photo */}
              <div className="absolute inset-4 rounded-full overflow-hidden bg-gradient-to-br from-gold/10 to-maroon/10">
                <img
                  src={BrideImg}
                  alt="Bride"
                  className="w-full h-full object-cover object-[center_15%] scale-[1.05] grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
            <h3 className="font-heading text-maroon text-2xl md:text-3xl mb-2">Chi.La.Sow. Kiranmai</h3>
            <div className="w-16 h-px bg-gold mx-auto my-3" />
            <p className="text-maroon/60 text-sm font-body">
              D/o Sri Pulukuri Venkat Rao<br />
              & Smt. Radha Kumari<br />
            </p>
          </motion.div>
        </div>

        {/* Bottom tagline */}
        <TextReveal delay={0.8} className="text-center mt-20">
          <div className="ornament-divider">
            <span className="text-gold">✦</span>
          </div>
          <p className="font-heading text-maroon/80 text-xl md:text-3xl italic leading-relaxed">
            "Two families<br />
            <span className="text-gold-dark">One beautiful beginning"</span>
          </p>
        </TextReveal>
      </motion.div>
    </section>
  )
}
