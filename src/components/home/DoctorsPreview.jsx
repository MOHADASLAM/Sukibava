import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, GraduationCap, UserRound } from 'lucide-react';
import { DOCTORS } from '../../data/hospitalData';
import SectionHeading from '../ui/SectionHeading';
import PillButton from '../ui/PillButton';

export default function DoctorsPreview({ onSelectDoctor }) {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-brand-sky-soft border-y border-brand-sky-border/70">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Medical Team"
          title="Meet Our Specialists (Sample Demo Profiles)"
          description="Editable demonstration profiles showing how verified doctors, qualifications, experience, and appointment actions will appear on the live portal."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DOCTORS.map((doc, idx) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand-sky-border bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative overflow-hidden bg-brand-sky aspect-[4/5]">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {doc.isDemo && (
                  <span className="absolute top-3 left-3 rounded-md bg-brand-teal px-2.5 py-1 text-[10.5px] font-semibold text-white shadow-sm">
                    Demo Profile
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-teal-dark">
                    {doc.specialization}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand-navy">
                    {doc.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-brand-muted">
                    <GraduationCap className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                    <span className="truncate">{doc.qualification}</span>
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-brand-muted">
                    <CalendarCheck className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                    <span>{doc.experience}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDoctor(doc)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-blue bg-white px-4 py-2.5 text-sm font-display font-semibold text-brand-blue hover:bg-brand-blue hover:text-white transition-colors"
                >
                  <UserRound className="h-4 w-4" />
                  <span>View Profile</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-11 text-center">
          <PillButton to="/doctors" variant="primary">
            Explore Full Doctor Directory
          </PillButton>
        </div>
      </div>
    </section>
  );
}
