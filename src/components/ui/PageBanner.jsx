import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PageBanner({ eyebrow, title, description, currentLabel }) {
  return (
    <section className="relative overflow-hidden bg-hero-sky border-b border-brand-sky-border/80">
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-teal/15 blur-2xl" />
      <div className="pointer-events-none absolute left-1/3 bottom-0 h-44 w-44 rounded-full bg-brand-blue/5 blur-xl" />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <nav
            aria-label="Breadcrumb"
            className="mb-4 inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted"
          >
            <Link to="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-brand-teal-dark font-semibold">{currentLabel}</span>
          </nav>

          {eyebrow && (
            <div className="mb-3">
              <span className="inline-flex rounded-md bg-brand-teal px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-sm">
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.12] tracking-tight text-brand-blue">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-brand-muted max-w-2xl">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
