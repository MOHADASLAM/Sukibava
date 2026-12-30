import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, GraduationCap, Search, UserRound } from 'lucide-react';
import PageBanner from '../components/ui/PageBanner';
import AppointmentCTA from '../components/home/AppointmentCTA';
import { DOCTORS } from '../data/hospitalData';

export default function DoctorsPage({ onSelectDoctor, onOpenAppointment }) {
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [query, setQuery] = useState('');

  const specializations = useMemo(
    () => ['All', ...Array.from(new Set(DOCTORS.map((d) => d.specialization)))],
    []
  );

  const filtered = useMemo(() => {
    return DOCTORS.filter((doc) => {
      const matchSpec = selectedSpec === 'All' || doc.specialization === selectedSpec;
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        doc.name.toLowerCase().includes(q) ||
        doc.specialization.toLowerCase().includes(q) ||
        doc.qualification.toLowerCase().includes(q);
      return matchSpec && matchQ;
    });
  }, [selectedSpec, query]);

  return (
    <>
      <PageBanner
        eyebrow="Doctor Directory"
        title="Meet Our Medical Team"
        description="Interactive directory featuring specialization filters, detailed profile drawers, and instant appointment requests. All entries below are sample demo profiles."
        currentLabel="Doctors"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          {/* Filters Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-4 mb-10">
            <div className="flex flex-wrap gap-2">
              {specializations.map((spec) => {
                const active = selectedSpec === spec;
                return (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => setSelectedSpec(spec)}
                    className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? 'bg-brand-blue text-white shadow-sm'
                        : 'bg-white text-brand-muted border border-brand-sky-border hover:border-brand-blue hover:text-brand-blue'
                    }`}
                  >
                    {spec}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="h-4 w-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctor or specialty..."
                className="w-full rounded-full border border-brand-sky-border bg-white pl-10 pr-4 py-2 text-sm text-brand-ink focus:outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft/60 p-12 text-center">
              <p className="font-display text-lg font-semibold text-brand-navy">
                No matching sample profiles found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSpec('All');
                  setQuery('');
                }}
                className="mt-4 rounded-full bg-brand-blue px-5 py-2 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((doc, idx) => (
                <motion.article
                  key={doc.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-brand-sky-border bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative overflow-hidden bg-brand-sky aspect-[4/5]">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-md bg-brand-teal px-2.5 py-1 text-[10.5px] font-semibold text-white shadow-sm">
                      Demo Profile
                    </span>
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

                    <div className="mt-5 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectDoctor(doc)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-blue bg-white px-4 py-2 text-sm font-display font-semibold text-brand-blue hover:bg-brand-sky-soft transition-colors"
                      >
                        <UserRound className="h-4 w-4" />
                        <span>View Profile</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenAppointment(doc)}
                        className="inline-flex w-full items-center justify-center rounded-full bg-brand-blue px-4 py-2 text-sm font-display font-semibold text-white hover:bg-brand-navy transition-colors"
                      >
                        Request Appointment
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      <AppointmentCTA onOpenAppointment={() => onOpenAppointment()} />
    </>
  );
}
