'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';

interface CloudinaryVideo {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  duration?: number;
}

export default function VideoPortfolio() {
  const [videos, setVideos] = useState<CloudinaryVideo[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<CloudinaryVideo | null>(null);
  const [loading, setLoading] = useState(true);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/cloudinary/videos');
        const data = await response.json();
        setVideos(data.videos || []);
      } catch (error) {
        console.error('Error fetching videos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const openVideo = (video: CloudinaryVideo) => {
    setSelectedVideo(video);
  };

  const closeVideo = () => {
    setSelectedVideo(null);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedVideo) {
        closeVideo();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedVideo]);

  // Generate thumbnail URL from video URL
  const getThumbnailUrl = (videoUrl: string) => {
    // Cloudinary automatically generates thumbnails by replacing video URL
    return videoUrl.replace(/\.(mp4|mov|webm)$/, '.jpg');
  };

  return (
    <section id="videos" className="min-h-screen bg-[#111] py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
          ref={ref}
        >
          <h2 className="mb-4 font-serif text-4xl font-light text-white sm:text-5xl md:text-6xl">
            Video Portfolio
          </h2>
          <p className="text-lg text-gray-400">
            Cinematic storytelling through motion
          </p>
        </motion.div>

        {loading ? (
          <div className="flex min-h-[400px] items-center justify-center">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-white" />
          </div>
        ) : videos.length === 0 ? (
          <div className="text-center text-gray-400">
            No videos available at the moment.
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {videos.map((video, index) => (
              <motion.div
                key={video.public_id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative aspect-video cursor-pointer overflow-hidden rounded-lg"
                onClick={() => openVideo(video)}
              >
                <div className="relative h-full w-full">
                  <Image
                    src={getThumbnailUrl(video.secure_url)}
                    alt={`Video thumbnail ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-all group-hover:bg-white/30"
                    >
                      <Play className="ml-1 h-10 w-10 text-white" fill="white" />
                    </motion.div>
                  </div>
                  {video.duration && (
                    <div className="absolute bottom-4 right-4 rounded bg-black/60 px-2 py-1 text-xs text-white backdrop-blur-sm">
                      {Math.floor(video.duration)}s
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
            onClick={closeVideo}
          >
            <button
              onClick={closeVideo}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative h-full w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={selectedVideo.secure_url}
                controls
                autoPlay
                className="h-full w-full rounded-lg"
              >
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

