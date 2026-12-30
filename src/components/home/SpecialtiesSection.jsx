import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Baby,
  Bone,
  Flower2,
  HeartPulse,
  ScanLine,
  Scissors,
  Siren,
  Stethoscope,
} from 'lucide-react';
import { SPECIALTIES } from '../../data/hospitalData';
import SectionHeading from '../ui/SectionHeading';
import PillButton from '../ui/PillButton';

const ICON_MAP = {
  Stethoscope,
  HeartPulse,
  Bone,
  Baby,
  Flower2,
  Scissors,
  Siren,
  ScanLine,
};

export default function SpecialtiesSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-brand-sky-soft medical-grid-bg border-y border-brand-sky-border/70">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Medical Specialties"
          title="Comprehensive Departments Ready for Confirmation"
          description="Modular department showcase tailored for Sukhibhava Hospital. Add, rename, or refine specialties once verified with hospital leadership."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALTIES.map((dept, idx) => {
            const Icon = ICON_MAP[dept.icon] || Stethoscope;
            return (
              <motion.div
                key={dept.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: (idx % 4) * 0.06 }}
                className="group flex flex-col justify-between rounded-2xl border border-brand-sky-border bg-white p-6 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-sky text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-brand-muted">
                      {dept.editableTag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
                    {dept.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {dept.short}
                  </p>
                </div>

                <Link
                  to={`/specialties?dept=${dept.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal-dark group-hover:text-brand-blue transition-colors"
                >
                  <span>Explore Department</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-11 text-center">
          <PillButton to="/specialties" variant="secondary">
            View All Specialties
          </PillButton>
        </div>
      </div>
    </section>
  );
}
