'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { getAboutContent } from '@/lib/content';
import Image from 'next/image';

export default function About() {
  const content = getAboutContent();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const stats = [
    { label: 'Years Experience', value: content.experience },
    { label: 'Happy Clients', value: content.clients },
  ];

  return (
    <section id="about" className="min-h-screen bg-[#0b0b0b] py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-serif text-4xl font-light text-white sm:text-5xl md:text-6xl">
            About
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative aspect-[3/4] overflow-hidden rounded-lg"
          >
            <Image
              src={content.image}
              alt={content.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div>
              <h3 className="mb-2 font-serif text-3xl font-light text-white sm:text-4xl">
                {content.name}
              </h3>
              <p className="text-lg text-gray-400">{content.title}</p>
            </div>

            <p className="text-lg leading-relaxed text-gray-300">
              {content.story}
            </p>

            <div className="border-l-2 border-amber-500/50 pl-6">
              <p className="italic text-gray-300">{content.philosophy}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="mb-2 font-serif text-4xl font-light text-amber-500">
                    {stat.value}+
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

