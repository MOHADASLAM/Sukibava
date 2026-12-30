import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import PageBanner from '../components/ui/PageBanner';
import Lightbox from '../components/ui/Lightbox';
import AppointmentCTA from '../components/home/AppointmentCTA';
import { GALLERY_ITEMS } from '../data/hospitalData';

const CATEGORIES = ['All', 'Hospital', 'Facilities', 'Doctors'];

export default function GalleryPage({ onOpenAppointment }) {
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const filtered = useMemo(() => {
    if (category === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === category);
  }, [category]);

  return (
    <>
      <PageBanner
        eyebrow="Photo Gallery"
        title="Hospital Spaces, Facilities & Medical Team"
        description="Click any photograph to view in full-screen lightbox mode. Replace illustrative demo images with verified campus photography before launch."
        currentLabel="Gallery"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setActiveIndex(null);
                  }}
                  className={`rounded-full px-5 py-2 text-sm font-display font-semibold transition-all ${
                    active
                      ? 'bg-brand-blue text-white shadow-pill'
                      : 'bg-brand-sky-soft text-brand-muted border border-brand-sky-border hover:border-brand-blue hover:text-brand-blue'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, delay: (idx % 4) * 0.04 }}
                onClick={() => setActiveIndex(idx)}
                className="group relative overflow-hidden rounded-2xl border border-brand-sky-border bg-brand-sky text-left shadow-card hover:shadow-card-hover transition-all focus:outline-none focus:ring-2 focus:ring-brand-teal"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      item.category === 'Doctors' ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/15 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />

                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-navy opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-brand-teal">
                    {item.category}
                  </span>
                  <h3 className="font-display text-sm font-bold leading-snug">{item.title}</h3>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        items={filtered}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(nextIdx) => setActiveIndex(nextIdx)}
      />

      <AppointmentCTA onOpenAppointment={onOpenAppointment} />
    </>
  );
}
