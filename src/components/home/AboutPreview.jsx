import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Eye, HeartHandshake } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import PillButton from '../ui/PillButton';

export default function AboutPreview() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Architectural Interior Photograph */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="absolute -left-4 -top-4 h-36 w-36 rounded-3xl bg-brand-sky -z-0 hidden sm:block" />
            <div className="relative z-10 overflow-hidden rounded-3xl shadow-card-hover border border-brand-sky-border">
              <img
                src="/images/about-hospital.jpg"
                alt="Welcoming reception atrium inside Sukhibhava Hospital concept"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>

            {/* Subtle floating philosophy badge */}
            <div className="relative z-20 mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 max-w-xs rounded-2xl bg-brand-navy p-5 text-white shadow-xl border border-white/10">
              <div className="flex items-center gap-2.5 text-brand-teal text-xs font-semibold uppercase tracking-wider mb-1.5">
                <HeartHandshake className="h-4 w-4" />
                <span>Our Philosophy</span>
              </div>
              <p className="text-sm leading-relaxed text-slate-100">
                “Attentive listening, clear explanations, and respectful care for every patient.”
              </p>
            </div>
          </motion.div>

          {/* Right: Copy, Mission & Vision, Learn More */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <span className="inline-flex items-center rounded-md bg-brand-teal px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-white mb-4">
              {HOSPITAL_INFO.about.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-brand-blue">
              {HOSPITAL_INFO.about.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              {HOSPITAL_INFO.about.summary}
            </p>

            {/* Mission & Vision compact cards */}
            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue text-white mb-3">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-brand-navy">Our Mission</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  {HOSPITAL_INFO.about.mission}
                </p>
              </div>

              <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal text-white mb-3">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-brand-navy">Our Vision</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                  {HOSPITAL_INFO.about.vision}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <PillButton to="/about" variant="primary">
                Learn More About Us
              </PillButton>
              <span className="text-xs text-brand-muted">
                Nizamabad Branch, Telangana
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
