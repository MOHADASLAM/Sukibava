import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-semibold tracking-wide uppercase mb-4 ${
            light
              ? 'bg-brand-teal/20 text-brand-teal border border-brand-teal/30'
              : 'bg-brand-teal text-white shadow-sm'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] ${
          light ? 'text-white' : 'text-brand-blue'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-slate-200' : 'text-brand-muted'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
