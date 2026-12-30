import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FACILITIES } from '../../data/hospitalData';
import SectionHeading from '../ui/SectionHeading';
import PillButton from '../ui/PillButton';

export default function FacilitiesPreview() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="Hospital Facilities"
            title="Modern Infrastructure & Patient-Ready Spaces"
            description="Illustrative facility photography presenting how Sukhibhava Hospital’s clinical, diagnostic, surgical, and inpatient spaces can be featured."
          />
          <PillButton to="/facilities" variant="secondary" className="self-start md:self-auto">
            All Facilities
          </PillButton>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.06 }}
              className="group overflow-hidden rounded-2xl border border-brand-sky-border bg-white shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-brand-sky">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-transparent to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-brand-navy shadow-md ring-1 ring-brand-navy/5">
                  {item.category}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted line-clamp-3">
                  {item.summary}
                </p>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-medium text-brand-teal-dark">
                    {item.verificationNote}
                  </span>
                  <Link
                    to="/facilities"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:text-brand-teal-dark transition-colors"
                  >
                    Details
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
