'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { getHeroContent } from '@/lib/content';
import { useEffect, useState } from 'react';

export default function Hero() {
  const content = getHeroContent();
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    // Debug: Log video URL
    console.log('Hero video URL:', content.videoUrl);
  }, [content.videoUrl]);

  const handleVideoLoad = () => {
    console.log('Video loaded successfully');
    setIsVideoLoaded(true);
    setVideoError(false);
  };

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error('Video error:', e);
    setVideoError(true);
    setIsVideoLoaded(false);
  };

  // Get optimized Cloudinary video URL with transformations
  const getOptimizedVideoUrl = (url: string) => {
    // If it's a Cloudinary URL, ensure it's properly formatted
    if (url.includes('res.cloudinary.com')) {
      // Check if transformations are already in the URL
      if (url.includes('/upload/v')) {
        // URL already has version, just return as is or add quality
        // Cloudinary videos work best with direct URLs
        return url;
      } else if (url.includes('/upload/')) {
        // Add quality optimization
        return url.replace('/upload/', '/upload/q_auto:best,f_auto/');
      }
    }
    return url;
  };

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        {/* Fallback background */}
        <div className={`absolute inset-0 bg-gradient-to-br from-[#0b0b0b] via-[#1a1a1a] to-[#0b0b0b] transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-0' : 'opacity-100'}`} />
        {!videoError && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            onLoadedData={handleVideoLoad}
            onCanPlay={handleVideoLoad}
            onLoadedMetadata={handleVideoLoad}
            onError={handleVideoError}
          >
            <source src={content.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
        {videoError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-white/50 text-sm">Video failed to load. Please check the URL.</p>
          </div>
        )}
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-6 font-serif text-5xl font-light leading-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {content.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-12 text-lg text-gray-300 sm:text-xl md:text-2xl"
          >
            {content.subtext}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <a
              href="#portfolio"
              className="group flex items-center gap-2 rounded-full bg-white/10 px-8 py-4 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
            >
              {content.ctaPrimary}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#booking"
              className="group flex items-center gap-2 rounded-full border border-white/30 bg-transparent px-8 py-4 text-white backdrop-blur-sm transition-all hover:border-white/50 hover:bg-white/10 hover:scale-105"
            >
              <Calendar className="h-5 w-5" />
              {content.ctaSecondary}
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="h-8 w-px bg-white/50"
        />
      </motion.div>
    </section>
  );
}

