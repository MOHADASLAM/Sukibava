import React from 'react';
import { motion } from 'framer-motion';
import { BedDouble, Building2, Clock, Stethoscope, UserCheck } from 'lucide-react';
import { HIGHLIGHTS } from '../../data/hospitalData';

const ICON_MAP = {
  Building2,
  BedDouble,
  Stethoscope,
  UserCheck,
  Clock,
};

export default function HighlightsStrip() {
  return (
    <section className="relative z-20 -mt-5 sm:-mt-8 pb-8 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Building2;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group rounded-2xl border border-brand-sky-border bg-white p-4 sm:p-5 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-sky text-brand-blue group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-md bg-brand-teal-soft px-2 py-0.5 text-[10px] font-semibold text-brand-teal-dark">
                    {item.note}
                  </span>
                </div>
                <p className="mt-4 font-display text-xl sm:text-[22px] font-bold tracking-tight text-brand-navy">
                  {item.value}
                </p>
                <p className="mt-0.5 text-xs sm:text-[13px] font-medium text-brand-muted">
                  {item.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
