'use client';

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { getContactContent } from '@/lib/content';
import { Send, Mail, Phone, MessageCircle } from 'lucide-react';

export default function BookingForm() {
  const contact = getContactContent();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    shootType: '',
    date: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate form submission (replace with actual API call)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSubmitting(false);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      shootType: '',
      date: '',
      message: '',
    });

    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="booking" className="min-h-screen bg-[#0b0b0b] py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 font-serif text-4xl font-light text-white sm:text-5xl md:text-6xl">
            {contact.bookingForm.title}
          </h2>
          <p className="text-lg text-gray-400">
            {contact.bookingForm.subtitle}
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-3">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="mb-6 font-serif text-2xl font-light text-white">
                Get in Touch
              </h3>
              <p className="mb-8 text-gray-400">
                Prefer to reach out directly? Use any of the methods below.
              </p>
            </div>

            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-4 text-gray-300 transition-colors hover:text-white"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
                <Mail className="h-5 w-5" />
              </div>
              <span>{contact.email}</span>
            </a>

            <a
              href={`tel:${contact.phone}`}
              className="flex items-center gap-4 text-gray-300 transition-colors hover:text-white"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
                <Phone className="h-5 w-5" />
              </div>
              <span>{contact.phone}</span>
            </a>

            <a
              href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-gray-300 transition-colors hover:text-white"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
                <MessageCircle className="h-5 w-5" />
              </div>
              <span>WhatsApp</span>
            </a>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 space-y-6"
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm text-gray-300">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm text-gray-300">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="phone" className="mb-2 block text-sm text-gray-300">
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="shootType" className="mb-2 block text-sm text-gray-300">
                  Type of Shoot *
                </label>
                <select
                  id="shootType"
                  name="shootType"
                  required
                  value={formData.shootType}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                  <option value="">Select a service</option>
                  <option value="wedding">Wedding Photography</option>
                  <option value="portraits">Portrait Sessions</option>
                  <option value="prewedding">Pre-Wedding Shoot</option>
                  <option value="events">Event Coverage</option>
                  <option value="birthday">Birthday Photography</option>
                  <option value="cinematic">Cinematic Video</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="date" className="mb-2 block text-sm text-gray-300">
                Preferred Date
              </label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-gray-300">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/20"
                placeholder="Tell us about your project..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting || submitted}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-black transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              {submitting ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                  Sending...
                </>
              ) : submitted ? (
                <>
                  <Send className="h-5 w-5" />
                  Request Sent!
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  {contact.bookingForm.title}
                </>
              )}
            </button>
            </motion.form>
        </div>
      </div>
    </section>
  );
}

