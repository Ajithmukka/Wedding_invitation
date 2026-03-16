import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="w-full bg-maroon-dark py-8 px-6 border-t border-gold/10">
      <div className="max-container flex flex-col items-center text-center">
        {/* Contact Info - Moved Upwards */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-6 mb-8"
        >
          <a href="mailto:mukkaajith@gmail.com" className="group">
            <p className="text-gold/40 text-[10px] uppercase tracking-widest mb-1 group-hover:text-gold transition-colors">Email</p>
            <p className="text-ivory font-body text-sm group-hover:text-gold-light transition-colors">mukkaajith@gmail.com</p>
          </a>
          <div className="hidden md:block w-px h-8 bg-gold/10 self-center" />
          <a href="tel:+919014752887" className="group">
            <p className="text-gold/40 text-[10px] uppercase tracking-widest mb-1 group-hover:text-gold transition-colors">Call / WhatsApp</p>
            <p className="text-ivory font-body text-sm group-hover:text-gold-light transition-colors">+91 9014752887</p>
          </a>
        </motion.div>

        {/* Marketing Text */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl border-t border-gold/5 pt-8"
        >
          <h4 className="font-heading text-gold text-lg mb-2 italic">
            Looking for a digital invitation?
          </h4>
          <p className="text-ivory/60 font-body text-xs leading-relaxed mb-6">
            Create a stunning, cinematic experience for your special day. <br className="hidden md:block" /><br></br>
            Get in touch to build your custom wedding website.
          </p>
        </motion.div>

        <p className="text-gold/30 text-[9px] uppercase tracking-[0.3em] font-body mt-4">
          Designed by Ajith Mukka
        </p>
      </div>
    </footer>
  );
};

export default Footer;
