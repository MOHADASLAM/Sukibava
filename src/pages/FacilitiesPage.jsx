import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Info } from 'lucide-react';
import PageBanner from '../components/ui/PageBanner';
import AppointmentCTA from '../components/home/AppointmentCTA';
import { FACILITIES } from '../data/hospitalData';

export default function FacilitiesPage({ onOpenAppointment }) {
  return (
    <>
      <PageBanner
        eyebrow="Hospital Facilities"
        title="Infrastructure, Diagnostics & Patient Amenities"
        description="Illustrative presentation of clinical facilities, diagnostic imaging, laboratory services, pharmacy access, and recovery rooms. Verify live availability prior to deployment."
        currentLabel="Facilities"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex items-start gap-2.5 rounded-2xl border border-brand-sky-border bg-brand-sky-soft px-4 py-3 text-sm text-brand-navy">
            <Info className="h-5 w-5 text-brand-teal-dark shrink-0 mt-0.5" />
            <span>
              <strong>Verification Reminder:</strong> Diagnostic scanners, ICU specifications, and
              pharmacy hours shown below are illustrative demo modules and should be confirmed with
              Sukhibhava Hospital, Nizamabad Branch before launch.
            </span>
          </div>

          <div className="space-y-10">
            {FACILITIES.map((item, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5 }}
                  className="grid items-center gap-8 lg:grid-cols-12 rounded-3xl border border-brand-sky-border bg-white p-5 sm:p-7 shadow-card"
                >
                  <div
                    className={`lg:col-span-6 overflow-hidden rounded-2xl bg-brand-sky ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>

                  <div className={`lg:col-span-6 space-y-4 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-brand-teal px-3 py-1 text-xs font-semibold text-white">
                        {item.category}
                      </span>
                      <span className="rounded-md bg-brand-sky px-3 py-1 text-xs font-medium text-brand-blue">
                        {item.verificationNote}
                      </span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                      {item.title}
                    </h2>
                    <p className="text-base leading-relaxed text-brand-muted">{item.summary}</p>
                    <ul className="grid sm:grid-cols-2 gap-2.5 pt-2">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm font-medium text-brand-ink"
                        >
                          <CheckCircle2 className="h-4 w-4 text-brand-teal shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <AppointmentCTA onOpenAppointment={onOpenAppointment} />
    </>
  );
}
