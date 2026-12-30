import React from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  FlaskConical,
  HeartPulse,
  Microscope,
  Pill,
  ScanLine,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { DOCTORS, HOSPITAL_INFO } from '../../data/hospitalData';
import PillButton from '../ui/PillButton';

const ICON_MAP = {
  Siren,
  Activity,
  HeartPulse,
  ScanLine,
  Pill,
  FlaskConical,
  Microscope,
};

export default function HeroSection({ onOpenAppointment }) {
  return (
    <section className="relative overflow-hidden bg-hero-sky">
      {/* Full-bleed atmospheric hospital building photography blending seamlessly into left sky */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <img
          src="/images/hero-building.jpg"
          alt="Modern Sukhibhava Hospital architectural concept"
          className="h-full w-full object-cover object-right"
        />
        {/* Soft sky gradient wash on left so headline pops effortlessly like the reference */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(244,249,255,0.97) 0%, rgba(235,244,253,0.92) 34%, rgba(225,239,252,0.55) 54%, rgba(225,239,252,0.06) 72%, rgba(225,239,252,0) 100%)',
          }}
        />
      </div>

      {/* Main Container */}
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* LEFT COLUMN — Headline, Badge, Description, Dual Split-Pill CTAs, Trust Row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 z-10"
          >
            {/* Brand label badge matching the reference's crisp teal pill */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-md bg-brand-teal px-4 py-1.5 text-xs sm:text-[13px] font-semibold text-white shadow-sm"
            >
              <span>{HOSPITAL_INFO.hero.badge}</span>
            </motion.div>

            {/* Primary Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-5 font-display text-[36px] sm:text-[46px] lg:text-[52px] xl:text-[56px] font-extrabold leading-[1.09] tracking-tight text-brand-blue"
            >
              Compassionate Care.
              <br />
              Better Health.
              <br />
              <span className="text-brand-navy">Brighter Futures.</span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-5 max-w-xl text-[15.5px] sm:text-[17px] leading-[1.68] text-slate-700"
            >
              {HOSPITAL_INFO.hero.description}
            </motion.p>

            {/* Dual Split-Pill CTAs (signature element from reference!) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4"
            >
              <PillButton
                onClick={onOpenAppointment}
                variant="primary"
                size="lg"
                className="justify-between sm:justify-start"
              >
                {HOSPITAL_INFO.hero.primaryCta}
              </PillButton>
              <PillButton
                to="/specialties"
                variant="secondary"
                size="lg"
                className="justify-between sm:justify-start"
              >
                {HOSPITAL_INFO.hero.secondaryCta}
              </PillButton>
            </motion.div>

            {/* Bottom Trust Row — echoes the avatar cluster from reference honestly */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-9 flex flex-wrap items-center gap-4 pt-2 pr-14 sm:pr-0"
            >
              <div className="flex -space-x-2.5">
                {DOCTORS.map((doc) => (
                  <img
                    key={doc.id}
                    src={doc.image}
                    alt={`${doc.name} sample preview`}
                    className="h-10 w-10 rounded-full object-cover object-top ring-2 ring-white shadow-sm bg-brand-sky"
                  />
                ))}
              </div>
              <div className="leading-snug">
                <div className="flex items-center gap-1.5 text-brand-navy font-semibold text-sm">
                  <ShieldCheck className="h-4 w-4 text-brand-teal shrink-0" />
                  <span>Patient-First Super Specialty Demo</span>
                </div>
                <p className="text-xs text-slate-600">
                  {HOSPITAL_INFO.hero.trustNote}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN — Mobile Hospital Image + Desktop Iconic Signage Panel */}
          <div className="lg:col-span-6 xl:col-span-6 relative flex flex-col lg:items-end justify-end min-h-[260px] sm:min-h-[340px] lg:min-h-[470px]">
            {/* Mobile / Tablet visible crisp architectural photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-full overflow-hidden rounded-3xl shadow-card-hover border border-white/80 lg:hidden"
            >
              <img
                src="/images/hero-building.jpg"
                alt="Modern Sukhibhava Hospital building showcase"
                className="aspect-[16/10] w-full object-cover object-right"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-navy/85 via-brand-navy/30 to-transparent p-4 flex flex-wrap gap-2">
                {['Emergency', 'ICU & CCU', 'Diagnostics', 'Pharmacy'].map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brand-navy shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Desktop vertical blue hospital signage card (inspired by building facade badges in reference!) */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:block rounded-2xl bg-brand-navy/95 backdrop-blur-md p-3.5 shadow-2xl border border-white/20 w-[210px] mb-2"
            >
              <p className="px-2 pb-2 mb-2 border-b border-white/15 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-teal">
                Key Services (Editable)
              </p>
              <ul className="space-y-1.5">
                {HOSPITAL_INFO.heroSignage.map((item) => {
                  const Icon = ICON_MAP[item.icon] || Activity;
                  const isRed = item.tone === 'red';
                  return (
                    <li key={item.label}>
                      <Link
                        to="/facilities"
                        className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-[11.5px] font-display font-semibold tracking-wide text-white hover:bg-white/15 transition-colors"
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded ${
                            isRed ? 'bg-red-500 text-white' : 'bg-white text-brand-blue'
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Crisp bottom angled white hairline edge */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-sky-border to-transparent" />
    </section>
  );
}
