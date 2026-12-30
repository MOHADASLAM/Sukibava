import React from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import PageBanner from '../components/ui/PageBanner';
import SectionHeading from '../components/ui/SectionHeading';
import AppointmentCTA from '../components/home/AppointmentCTA';
import { HOSPITAL_INFO } from '../data/hospitalData';

const VALUE_ICONS = [HeartHandshake, ShieldCheck, Sparkles, Users];

export default function AboutPage({ onOpenAppointment }) {
  return (
    <>
      <PageBanner
        eyebrow="About Sukhibhava Hospital"
        title="Compassion, Integrity & Patient-First Healthcare"
        description="Discover the vision, philosophy, and care environment designed for families across Nizamabad and Telangana."
        currentLabel="About Us"
      />

      {/* Overview Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6 space-y-5"
            >
              <span className="inline-flex rounded-md bg-brand-sky px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-blue">
                Hospital Overview
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-blue leading-tight">
                {HOSPITAL_INFO.about.title}
              </h2>
              <p className="text-base leading-relaxed text-brand-muted">
                {HOSPITAL_INFO.about.summary}
              </p>
              <p className="text-base leading-relaxed text-brand-muted">
                {HOSPITAL_INFO.about.extended}
              </p>
              <div className="rounded-2xl border-l-4 border-brand-teal bg-brand-sky-soft p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-teal-dark mb-1">
                  Healthcare Philosophy
                </p>
                <p className="font-display text-base font-medium text-brand-navy">
                  “{HOSPITAL_INFO.about.philosophy}”
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-6"
            >
              <div className="overflow-hidden rounded-3xl border border-brand-sky-border shadow-card-hover">
                <img
                  src="/images/about-hospital.jpg"
                  alt="Sukhibhava Hospital reception atrium showcase"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-brand-sky-soft border-y border-brand-sky-border/70">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white border border-brand-sky-border p-8 shadow-card"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-blue text-white mb-5">
              <Compass className="h-7 w-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-brand-navy">Our Mission</h3>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">
              {HOSPITAL_INFO.about.mission}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="rounded-3xl bg-white border border-brand-sky-border p-8 shadow-card"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-teal text-white mb-5">
              <Eye className="h-7 w-7" />
            </div>
            <h3 className="font-display text-2xl font-bold text-brand-navy">Our Vision</h3>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">
              {HOSPITAL_INFO.about.vision}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles That Guide Every Patient Interaction"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOSPITAL_INFO.about.values.map((val, idx) => {
              const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft/60 p-6 hover:bg-white hover:shadow-card transition-all"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-sky text-brand-blue mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-brand-navy">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Infrastructure Preview */}
      <section className="py-16 bg-brand-sky-soft border-t border-brand-sky-border/70">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-teal px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white mb-4">
                <Building2 className="h-3.5 w-3.5" />
                Infrastructure Showcase
              </span>
              <h2 className="font-display text-3xl font-bold text-brand-blue leading-tight">
                Calm, Hygienic & Accessible Clinical Spaces
              </h2>
              <p className="mt-3 text-base leading-relaxed text-brand-muted">
                Illustrative exterior and recovery visuals show how Sukhibhava Hospital can present
                its physical campus clearly for visiting patients and families. Replace with actual
                campus photographs before launch.
              </p>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-brand-sky-border shadow-card">
                <img
                  src="/images/hero-building.jpg"
                  alt="Hospital exterior architectural concept"
                  className="aspect-[4/3] w-full object-cover object-right"
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-brand-sky-border shadow-card">
                <img
                  src="/images/facility-ward.jpg"
                  alt="Private inpatient recovery suite showcase"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppointmentCTA onOpenAppointment={onOpenAppointment} />
    </>
  );
}
