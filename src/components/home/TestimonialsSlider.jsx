import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/hospitalData';
import SectionHeading from '../ui/SectionHeading';

export default function TestimonialsSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[index];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-brand-sky-soft border-y border-brand-sky-border/70 overflow-hidden">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Patient Stories (Sample)"
          title="Trusted Feedback Layout — Demo Preview"
          description="These clearly marked placeholder slides illustrate how verified patient testimonials (collected with consent) will be featured on the live website."
        />

        <div className="mt-10 relative">
          <div className="rounded-3xl border border-brand-sky-border bg-white p-7 sm:p-11 shadow-card relative overflow-hidden">
            <div className="absolute -right-8 -top-8 text-brand-sky pointer-events-none">
              <Quote className="h-44 w-44" />
            </div>

            <div className="relative z-10 min-h-[190px] flex flex-col justify-between">
              <div className="inline-flex self-start items-center gap-2 rounded-md bg-amber-50 border border-amber-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-800 mb-5">
                Sample Testimonial — Replace With Verified Patient Review
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                >
                  <p className="font-display text-lg sm:text-2xl font-medium leading-relaxed text-brand-navy max-w-3xl">
                    {current.quote}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100">
                    <div>
                      <p className="font-display text-base font-bold text-brand-blue">
                        {current.name}
                      </p>
                      <p className="text-xs sm:text-sm text-brand-muted">
                        {current.context} • {current.department}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Slider Controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-sky-border bg-white text-brand-navy hover:bg-brand-blue hover:text-white transition-colors shadow-sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show sample testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index ? 'w-8 bg-brand-teal' : 'w-2.5 bg-slate-300 hover:bg-brand-blue/50'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-sky-border bg-white text-brand-navy hover:bg-brand-blue hover:text-white transition-colors shadow-sm"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
