import React from 'react';
import { CalendarCheck, Phone, ShieldCheck } from 'lucide-react';
import PageBanner from '../components/ui/PageBanner';
import AppointmentForm from '../components/appointment/AppointmentForm';
import { HOSPITAL_INFO } from '../data/hospitalData';

export default function AppointmentPage({ onNotify }) {
  return (
    <>
      <PageBanner
        eyebrow="Appointment Request"
        title="Schedule Your Visit With Ease"
        description="Simple, mobile-friendly consultation request flow ready for backend integration with Sukhibhava Hospital’s scheduling desk."
        currentLabel="Appointment"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-3xl border border-brand-sky-border bg-white p-6 sm:p-9 shadow-card">
            <h2 className="font-display text-2xl font-bold text-brand-navy mb-2">
              Patient Appointment Details
            </h2>
            <p className="text-sm text-brand-muted mb-6">
              Fill in the form below to test validation, date/time selection, and confirmation state.
            </p>
            <AppointmentForm onNotify={onNotify} />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-brand-navy p-7 text-white shadow-card">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal text-white mb-4">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-bold">Need Immediate Assistance?</h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                For urgent inquiries, the live site will prominently display Sukhibhava Hospital’s
                verified front-desk and emergency helpline numbers.
              </p>
              <p className="mt-4 font-display text-lg font-bold text-brand-teal">
                {HOSPITAL_INFO.phoneDisplay}
              </p>
              <p className="text-xs text-slate-400">Placeholder Demo Contact</p>
            </div>

            <div className="rounded-3xl border border-brand-sky-border bg-brand-sky-soft p-6 space-y-4">
              <div className="flex items-start gap-3">
                <CalendarCheck className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-sm font-bold text-brand-navy">
                    Fast & Simple Flow
                  </h4>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    Designed to be effortless for patients and caregivers on smartphones.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-5 w-5 text-brand-teal-dark shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display text-sm font-bold text-brand-navy">
                    Ready for Backend API
                  </h4>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    Prepared to connect directly to Node.js, Express, and MongoDB scheduling APIs.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
