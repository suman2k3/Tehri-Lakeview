import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactForm } from './ContactForm';

interface ContactPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Contact inquiry popup modal sharing the Contact page form.
 */
export const ContactPopup: React.FC<ContactPopupProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-popup-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-luxury-cream border border-luxury-gold/30 rounded-lg shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-left"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/80 hover:bg-white text-luxury-charcoal flex items-center justify-center border border-luxury-gold/20 transition-colors duration-200 cursor-pointer"
              aria-label="Close popup"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header */}
            <div className="mb-5 pr-6">
              <span className="section-label mb-1.5">QUICK INQUIRY</span>
              <h2
                id="contact-popup-title"
                className="font-serif font-semibold text-2xl sm:text-3xl text-luxury-charcoal leading-tight mb-2"
              >
                Get in Touch with Us
              </h2>
              <div className="w-12 h-[2px] bg-luxury-gold mb-3" />
              <p className="font-sans text-xs sm:text-sm text-[#4E5968] leading-relaxed">
                Planning a stay at Tehri Lakeview Sunrise Cottages? Send us your inquiry and our team will reach out shortly.
              </p>
            </div>

            {/* Shared Contact Form */}
            <ContactForm />

            {/* Link to Full Contact Page */}
            <div className="mt-4 pt-3 border-t border-luxury-gold/15 text-center">
              <Link
                to="/contact"
                onClick={onClose}
                className="font-sans text-xs font-medium text-[#284B63] hover:text-luxury-gold transition-colors duration-200 underline underline-offset-4"
              >
                Or visit our full Contact Page &rarr;
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
