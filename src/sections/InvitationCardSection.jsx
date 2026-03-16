import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import TextReveal from '../components/TextReveal'
import ImageModal from '../components/ImageModal'

export default function InvitationCardSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center py-24 px-6"
      id="invitation"
      style={{
        background: 'linear-gradient(180deg, #5A0F1C 0%, #3D0A13 100%)',
      }}
    >
      {/* Decorative background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="max-w-3xl mx-auto w-full relative z-10">
        <TextReveal className="text-center mb-12">
          <p className="font-body text-gold-light/50 tracking-[0.3em] uppercase text-xs md:text-sm mb-4">
            Our Invitation
          </p>
          <h2 className="font-heading text-champagne text-3xl md:text-4xl">
            The Wedding Card
          </h2>
        </TextReveal>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 15 }}
          animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          whileHover={{ scale: 1.03, boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}
          className="cursor-pointer mx-auto max-w-lg"
          onClick={() => setIsModalOpen(true)}
          style={{ perspective: '1000px' }}
        >
          {/* Invitation card placeholder */}
          <div
            className="relative rounded-lg overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #FFF8E7, #F7E7CE, #FFF8E7)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3), 0 0 80px rgba(212,175,55,0.15)',
            }}
          >
            {/* Ornate border */}
            <div className="absolute inset-2 border-2 border-gold/30 rounded-md pointer-events-none" />
            <div className="absolute inset-4 border border-gold/15 rounded-sm pointer-events-none" />

            <div className="p-10 md:p-16 text-center">
              {/* Top ornament */}
              <div className="flex justify-center mb-6">
                <svg width="80" height="30" viewBox="0 0 80 30" className="text-gold">
                  <path d="M40 0C30 15,0 15,0 15C0 15,30 15,40 30C40 30,50 15,80 15C80 15,50 15,40 0Z" fill="currentColor" fillOpacity="0.4" />
                </svg>
              </div>

              <p className="text-maroon/60 text-xs tracking-[0.3em] uppercase mb-4 font-body">
                ✦ Shubh Vivah ✦
              </p>

              <h3 className="font-heading text-maroon text-xl md:text-2xl mb-2">
                Smt. Akarapu Saritha &<br />Sri Akarapu Venkatesh
              </h3>

              <p className="text-maroon/60 text-sm mb-6 font-body">
                Cordially invite you to the wedding of their beloved son
              </p>

              <div className="w-20 h-px bg-gold mx-auto mb-6" />

              <h2 className="font-script text-gold-dark text-4xl md:text-5xl mb-2">Sai Kiran</h2>
              <p className="text-maroon/70 text-lg my-3 font-heading">&</p>
              <h2 className="font-script text-gold-dark text-4xl md:text-5xl mb-2">Kiranmai</h2>

              <p className="text-maroon/50 text-sm mt-2 mb-6 font-body">
                D/o Sri Pulukuri Venkat Rao & Smt. Radha Kumari
              </p>

              <div className="w-20 h-px bg-gold mx-auto mb-6" />

              <p className="font-heading text-maroon text-lg">
                Wednesday, 1st April 2026
              </p>
              <p className="text-maroon/60 text-sm font-body mt-1">
                at 9:37 AM
              </p>
              <p className="text-maroon/50 text-xs font-body mt-1">
                Utthara Nakshatram · Vrushabha Lagnam
              </p>

              <div className="mt-6 pt-6 border-t border-gold/20">
                <p className="text-maroon/70 text-sm font-body">
                  Frieden Farmstead, Aziz Nagar, Hyderabad
                </p>
              </div>

              {/* Bottom ornament */}
              <div className="flex justify-center mt-6">
                <svg width="80" height="30" viewBox="0 0 80 30" className="text-gold rotate-180">
                  <path d="M40 0C30 15,0 15,0 15C0 15,30 15,40 30C40 30,50 15,80 15C80 15,50 15,40 0Z" fill="currentColor" fillOpacity="0.4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Click hint */}
          <p className="text-center text-champagne/40 text-xs mt-4 font-body">
            Click to enlarge
          </p>
        </motion.div>
      </div>

      <ImageModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        alt="Wedding Invitation Card"
      />
    </section>
  )
}
