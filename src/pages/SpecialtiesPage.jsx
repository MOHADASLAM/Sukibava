import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Baby,
  Bone,
  CheckCircle2,
  Flower2,
  HeartPulse,
  Info,
  ScanLine,
  Scissors,
  Siren,
  Stethoscope,
} from 'lucide-react';
import PageBanner from '../components/ui/PageBanner';
import PillButton from '../components/ui/PillButton';
import AppointmentCTA from '../components/home/AppointmentCTA';
import { SPECIALTIES } from '../data/hospitalData';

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

export default function SpecialtiesPage({ onOpenAppointment }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('dept') || SPECIALTIES[0].id;
  const [selectedId, setSelectedId] = useState(
    SPECIALTIES.some((d) => d.id === initialId) ? initialId : SPECIALTIES[0].id
  );

  useEffect(() => {
    const param = searchParams.get('dept');
    if (param && SPECIALTIES.some((d) => d.id === param)) {
      setSelectedId(param);
    }
  }, [searchParams]);

  const active = SPECIALTIES.find((d) => d.id === selectedId) || SPECIALTIES[0];
  const ActiveIcon = ICON_MAP[active.icon] || Stethoscope;

  const selectDept = (id) => {
    setSelectedId(id);
    setSearchParams({ dept: id });
  };

  return (
    <>
      <PageBanner
        eyebrow="Medical Specialties"
        title="Departments & Care Services"
        description="Structured specialty showcase ready for Sukhibhava Hospital. Every department block can be updated with confirmed services, doctors, and timings."
        currentLabel="Specialties"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-8 flex items-start gap-2.5 rounded-2xl border border-brand-sky-border bg-brand-sky-soft px-4 py-3 text-sm text-brand-navy">
            <Info className="h-5 w-5 text-brand-teal-dark shrink-0 mt-0.5" />
            <span>
              <strong>Editable Demonstration Content:</strong> Departments listed below represent a
              modular presentation structure. Confirm active clinical specialties with the hospital
              before publishing live.
            </span>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Selector List */}
            <div className="lg:col-span-4 space-y-2">
              {SPECIALTIES.map((dept) => {
                const Icon = ICON_MAP[dept.icon] || Stethoscope;
                const isSelected = dept.id === selectedId;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => selectDept(dept.id)}
                    className={`w-full flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-brand-blue bg-brand-blue text-white shadow-pill'
                        : 'border-brand-sky-border bg-white text-brand-ink hover:bg-brand-sky-soft'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                        isSelected ? 'bg-brand-teal text-white' : 'bg-brand-sky text-brand-blue'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold truncate">{dept.name}</p>
                      <p
                        className={`text-[11px] ${
                          isSelected ? 'text-slate-200' : 'text-brand-muted'
                        }`}
                      >
                        {dept.editableTag}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Active Department Detail */}
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-8 rounded-3xl border border-brand-sky-border bg-brand-sky-soft/50 p-6 sm:p-10 shadow-card self-start"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue text-white shadow-md">
                    <ActiveIcon className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="inline-block rounded bg-brand-teal-soft px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-teal-dark mb-1">
                      {active.editableTag}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                      {active.name}
                    </h2>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-brand-muted">{active.short}</p>
              <p className="mt-3 text-base leading-relaxed text-brand-muted">{active.overview}</p>

              <div className="mt-8 rounded-2xl bg-white border border-brand-sky-border p-6">
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-navy mb-4">
                  Sample Care & Consultation Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {active.services.map((srv) => (
                    <div
                      key={srv}
                      className="flex items-start gap-2.5 text-sm font-medium text-brand-ink"
                    >
                      <CheckCircle2 className="h-4 w-4 text-brand-teal shrink-0 mt-0.5" />
                      <span>{srv}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <PillButton onClick={onOpenAppointment}>
                  Request Consultation
                </PillButton>
                <span className="text-xs text-brand-muted">
                  Confirm active OPD schedule before publishing.
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <AppointmentCTA onOpenAppointment={onOpenAppointment} />
    </>
  );
}
