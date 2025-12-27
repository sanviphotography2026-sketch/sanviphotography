'use client';

import { motion } from 'framer-motion';
import { Instagram, Youtube, Linkedin, ArrowUp } from 'lucide-react';
import { getSocialContent } from '@/lib/content';
import { useEffect, useState } from 'react';

export default function Footer() {
  const social = getSocialContent();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0b0b0b] border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <p className="mb-2 font-serif text-2xl font-light text-white">
              SV Photography
            </p>
            <p className="text-sm text-gray-400">
              © {currentYear} All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/5 p-3 text-white transition-all hover:bg-white/10 hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white/5 p-3 text-white transition-all hover:bg-white/10 hover:scale-110"
              aria-label="YouTube"
            >
              <Youtube className="h-5 w-5" />
            </a>


          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </footer>
  );
}

