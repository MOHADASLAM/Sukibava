import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Building2,
  HeartHandshake,
  MapPin,
  Smartphone,
  Smile,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../../data/hospitalData';
import SectionHeading from '../ui/SectionHeading';

const ICON_MAP = {
  HeartHandshake,
  Award,
  Building2,
  MapPin,
  Smile,
  Smartphone,
};

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Designed Around Trust, Clarity & Patient Comfort"
          description="Every pillar below reflects patient-first healthcare principles—ready to be paired with verified hospital milestones before going live."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || HeartHandshake;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.07 }}
                className="group flex gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 hover:border-brand-teal/50 hover:bg-brand-sky-soft/60 hover:shadow-card transition-all duration-300"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-teal-soft text-brand-teal-dark group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
