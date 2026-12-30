import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, ShieldCheck } from 'lucide-react';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import PillButton from '../ui/PillButton';

export default function AppointmentCTA({ onOpenAppointment }) {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2rem] bg-brand-navy px-6 py-12 sm:px-12 sm:py-16 text-white shadow-2xl"
        >
          {/* Subtle architectural accent shapes */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-teal/20 blur-2xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-brand-blue-light/30 blur-2xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-md bg-brand-teal/20 border border-brand-teal/35 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-teal mb-4">
                <ShieldCheck className="h-3.5 w-3.5" />
                Sukhibhava Hospital • Nizamabad Branch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-tight">
                Your Health Deserves the Best Care.
              </h2>
              <p className="mt-4 text-base sm:text-[17px] text-slate-200 leading-relaxed">
                Preview our streamlined appointment request experience designed for patients of all
                age groups across desktop and mobile devices.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
              <PillButton
                onClick={onOpenAppointment}
                variant="light"
                size="lg"
                className="justify-between sm:justify-start"
              >
                Book an Appointment
              </PillButton>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-display font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <PhoneCall className="h-4 w-4 text-brand-teal" />
                <span>{HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
