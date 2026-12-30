import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import PageBanner from '../components/ui/PageBanner';
import PillButton from '../components/ui/PillButton';
import { HOSPITAL_INFO } from '../data/hospitalData';
import { submitContactInquiry } from '../utils/apiClient';

const INITIAL = { name: '', phone: '', email: '', subject: '', message: '' };

export default function ContactPage({ onOpenAppointment, onNotify }) {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sentReceipt, setSentReceipt] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (form.phone.replace(/[^\d]/g, '').length < 10)
      next.phone = 'Enter a valid 10-digit phone number.';
    if (!form.message.trim()) next.message = 'Please enter a short message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    try {
      const res = await submitContactInquiry(form);
      setSentReceipt(res);
      onNotify?.({
        type: 'success',
        title: 'Inquiry Validated (Demo)',
        message: `Reference ${res.referenceId} generated locally.`,
      });
    } finally {
      setSending(false);
    }
  };

  const inputClass = (hasErr) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm text-brand-ink bg-white focus:outline-none focus:ring-2 ${
      hasErr
        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
        : 'border-slate-300 focus:border-brand-blue focus:ring-brand-blue/15'
    }`;

  return (
    <>
      <PageBanner
        eyebrow="Contact Us"
        title="Reach Sukhibhava Hospital, Nizamabad"
        description="Update placeholder phone numbers, official email, and verified street address prior to launch."
        currentLabel="Contact"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          {/* Contact Info Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue text-white mb-4">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-brand-navy">Hospital Address</h3>
              <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                {HOSPITAL_INFO.address}
              </p>
            </div>

            <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal text-white mb-4">
                <Phone className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-brand-navy">Phone Numbers</h3>
              <p className="mt-1.5 text-sm text-brand-muted">
                Desk: <span className="font-semibold text-brand-ink">{HOSPITAL_INFO.phoneDisplay}</span>
                <br />
                Emergency: <span className="font-semibold text-brand-ink">{HOSPITAL_INFO.emergencyDisplay}</span>
              </p>
              <span className="mt-2 inline-block text-[11px] text-brand-teal-dark font-medium">
                Placeholder — verify before launch
              </span>
            </div>

            <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-blue text-white mb-4">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-brand-navy">Email Address</h3>
              <p className="mt-1.5 text-sm text-brand-muted break-all">{HOSPITAL_INFO.email}</p>
              <span className="mt-2 inline-block text-[11px] text-brand-teal-dark font-medium">
                Editable placeholder
              </span>
            </div>

            <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-teal text-white mb-4">
                <Clock className="h-5 w-5" />
              </div>
              <h3 className="font-display text-base font-bold text-brand-navy">Working Hours</h3>
              <p className="mt-1.5 text-sm text-brand-muted">
                OPD & Emergency timings configurable upon confirmation.
              </p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-6 rounded-3xl border border-brand-sky-border bg-white p-6 sm:p-8 shadow-card">
              <h2 className="font-display text-2xl font-bold text-brand-navy">
                Send an Inquiry (Demo Form)
              </h2>
              <p className="mt-1.5 text-sm text-brand-muted mb-6">
                Demonstrates responsive client-side validation ready for backend email or CRM
                integration.
              </p>

              {sentReceipt ? (
                <div className="rounded-2xl bg-brand-teal-soft border border-brand-teal/40 p-6 text-center">
                  <CheckCircle2 className="h-12 w-12 text-brand-teal mx-auto mb-3" />
                  <h3 className="font-display text-xl font-bold text-brand-navy">
                    Message Validated (Demo Mode)
                  </h3>
                  <p className="mt-2 text-sm text-brand-muted">{sentReceipt.message}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSentReceipt(null);
                      setForm(INITIAL);
                    }}
                    className="mt-5 rounded-full bg-brand-blue px-5 py-2 text-sm font-semibold text-white"
                  >
                    Send Another Demo Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="flex items-start gap-2 rounded-xl bg-brand-sky px-3.5 py-2.5 text-xs text-brand-navy">
                    <Info className="h-4 w-4 text-brand-teal-dark shrink-0 mt-0.5" />
                    <span>Frontend preview only — messages are not transmitted externally.</span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full name"
                        className={inputClass(errors.name)}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit number"
                        className={inputClass(errors.phone)}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        className={inputClass(false)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="General inquiry"
                        className={inputClass(false)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-brand-navy mb-1.5">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can our team help you?"
                      className={inputClass(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <PillButton type="submit" disabled={sending}>
                      {sending ? (
                        <span className="inline-flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </span>
                      ) : (
                        'Send Demo Message'
                      )}
                    </PillButton>
                    <button
                      type="button"
                      onClick={onOpenAppointment}
                      className="text-sm font-semibold text-brand-blue hover:text-brand-teal-dark transition-colors"
                    >
                      Need an appointment instead?
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Map Panel */}
            <div className="lg:col-span-6 flex flex-col rounded-3xl overflow-hidden border border-brand-sky-border bg-brand-sky shadow-card min-h-[420px]">
              <iframe
                title="Sukhibhava Hospital Nizamabad Branch Location Map"
                src={HOSPITAL_INFO.mapEmbedUrl}
                className="w-full flex-1 min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 bg-brand-navy px-5 py-4 text-white">
                <div>
                  <p className="font-display text-sm font-semibold">
                    Nizamabad Branch, Telangana
                  </p>
                  <p className="text-xs text-slate-300">
                    Pin exact hospital entrance coordinates prior to launch.
                  </p>
                </div>
                <a
                  href={HOSPITAL_INFO.mapExternalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-4 py-2 text-xs font-semibold text-white hover:bg-brand-teal-dark transition-colors"
                >
                  Open Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
