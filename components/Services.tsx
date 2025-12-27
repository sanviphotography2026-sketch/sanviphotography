'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { getServicesContent } from '@/lib/content';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  const services = getServicesContent();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="min-h-screen bg-[#111] py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-serif text-4xl font-light text-white sm:text-5xl md:text-6xl">
            Services
          </h2>
          <p className="text-lg text-gray-400">
            Premium photography and videography services
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-lg bg-white/[0.05] border border-white/10 p-8 backdrop-blur-sm transition-all hover:bg-white/[0.08] hover:border-white/20"
            >
              <h3 className="mb-4 font-serif text-2xl font-light text-white">
                {service.title}
              </h3>
              <p className="mb-6 text-base leading-relaxed text-gray-400">{service.description}</p>

              {service.startingPrice && (
                <p className="mb-6 text-sm font-medium text-amber-500/90">
                  {service.startingPrice}
                </p>
              )}

              {service.features && service.features.length > 0 && (
                <ul className="mb-6 space-y-2.5">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm leading-relaxed text-gray-300">
                      <span className="mr-2.5 mt-0.5 text-amber-500/90 font-bold">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              <a
                href="#booking"
                className="group/btn inline-flex items-center gap-2 text-white text-sm font-medium transition-all hover:text-amber-500 hover:gap-3"
              >
                Book Now
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

