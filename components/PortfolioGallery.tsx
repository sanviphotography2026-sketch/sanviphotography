'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface CloudinaryImage {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  category?: string;
  uniqueKey?: string;
}

const categories = ['all', 'wedding', 'portraits', 'prewedding', 'events', 'birthday', 'cinematic'];

// Format category names for display
const getCategoryDisplayName = (category: string): string => {
  const displayNames: Record<string, string> = {
    all: 'All',
    wedding: 'Wedding',
    portraits: 'Portraits',
    prewedding: 'Pre-Wedding',
    events: 'Events',
    birthday: 'Birthday',
    cinematic: 'Cinematic',
  };
  return displayNames[category] || category.charAt(0).toUpperCase() + category.slice(1);
};

export default function PortfolioGallery() {
  const [images, setImages] = useState<Record<string, CloudinaryImage[]>>({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      const imageData: Record<string, CloudinaryImage[]> = {};

      for (const category of categories.slice(1)) {
        try {
          const response = await fetch(`/api/cloudinary/images?category=${category}`);
          const data = await response.json();
          // Remove duplicates based on public_id
          const uniqueImages = (data.images || []).filter((image: CloudinaryImage, index: number, self: CloudinaryImage[]) =>
            index === self.findIndex((img) => img.public_id === image.public_id)
          );
          imageData[category] = uniqueImages;
        } catch (error) {
          console.error(`Error fetching ${category} images:`, error);
          imageData[category] = [];
        }
      }

      setImages(imageData);
      setLoading(false);
    };

    fetchImages();
  }, []);

  // Create unique images array with category info to prevent duplicates
  const allImages = Object.entries(images).flatMap(([category, imgs]) =>
    imgs.map((img) => ({ ...img, category, uniqueKey: `${category}-${img.public_id}` }))
  );

  // Remove duplicates from allImages based on public_id (keep first occurrence)
  const seenPublicIds = new Set<string>();
  const uniqueAllImages = allImages.filter((img) => {
    if (seenPublicIds.has(img.public_id)) {
      return false; // Skip duplicate
    }
    seenPublicIds.add(img.public_id);
    return true;
  });

  const filteredImages = selectedCategory === 'all'
    ? uniqueAllImages
    : (images[selectedCategory] || []).map((img) => ({
      ...img,
      category: selectedCategory,
      uniqueKey: `${selectedCategory}-${img.public_id}`
    }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setLightboxIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
    } else {
      setLightboxIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
      if (e.key === 'ArrowRight') navigateLightbox('next');
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [lightboxOpen, filteredImages.length]);

  return (
    <section id="portfolio" ref={ref} className="min-h-screen bg-[#0b0b0b] py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-serif text-4xl font-light text-white sm:text-5xl md:text-6xl">
            Portfolio
          </h2>
          <p className="text-lg text-gray-400">
            Explore our collection of visual stories
          </p>
        </motion.div>

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 flex flex-wrap justify-center gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-6 py-2 text-sm font-medium transition-all capitalize ${selectedCategory === category
                ? 'bg-white text-black'
                : 'bg-white/10 text-white hover:bg-white/20'
                }`}
            >
              {getCategoryDisplayName(category)}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="text-center text-gray-400">
            No images found in this category.
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.uniqueKey || `${image.category || 'image'}-${image.public_id}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-lg"
                  onClick={() => openLightbox(index)}
                >
                  <Image
                    src={image.secure_url}
                    alt={`Portfolio image ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    unoptimized={image.secure_url.includes('cloudinary.com')}
                    onError={(e) => {
                      console.error('Image failed to load:', image.secure_url);
                      const target = e.target as HTMLImageElement;
                      if (target.parentElement) {
                        target.parentElement.style.display = 'none';
                      }
                    }}
                    onLoad={() => {
                      // Image loaded successfully
                    }}
                  />
                  <div className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/50" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-lg font-medium text-white">
                      View Image
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && filteredImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            {filteredImages.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox('prev');
                  }}
                  className="absolute left-4 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigateLightbox('next');
                  }}
                  className="absolute right-4 z-10 rounded-full bg-white/10 p-3 text-white backdrop-blur-md transition hover:bg-white/20"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative h-full w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filteredImages[lightboxIndex].secure_url}
                alt={`Lightbox image ${lightboxIndex + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>

            {filteredImages.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md">
                {lightboxIndex + 1} / {filteredImages.length}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

