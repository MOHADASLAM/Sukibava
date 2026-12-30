import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import HospitalLogo from '../ui/HospitalLogo';
import { HOSPITAL_INFO, NAV_LINKS, SPECIALTIES } from '../../data/hospitalData';

export default function Navbar({ onOpenAppointment }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [deptOpen, setDeptOpen] = useState(false);
  const [mobileDeptOpen, setMobileDeptOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDeptOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDeptOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-nav border-b border-brand-sky-border/80'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex h-[78px] max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Left: Brand Logo */}
        <Link to="/" className="shrink-0 focus:outline-none" aria-label="Sukhibhava Hospital Home">
          <HospitalLogo />
        </Link>

        {/* Center: Navigation Links */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            if (link.hasDropdown) {
              const isActive = pathname.startsWith('/specialties');
              return (
                <div
                  key={link.label}
                  className="relative"
                  ref={dropdownRef}
                  onMouseEnter={() => setDeptOpen(true)}
                  onMouseLeave={() => setDeptOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDeptOpen((v) => !v)}
                    aria-expanded={deptOpen}
                    className={`relative inline-flex items-center gap-1 py-2 text-[13px] font-semibold tracking-wide transition-colors ${
                      isActive ? 'text-brand-teal-dark' : 'text-brand-ink hover:text-brand-blue'
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        deptOpen ? 'rotate-180' : ''
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-brand-teal"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {deptOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-[520px] z-50"
                      >
                        <div className="rounded-2xl border border-brand-sky-border bg-white p-4 shadow-card-hover">
                          <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-100">
                            <span className="text-xs font-semibold uppercase tracking-wider text-brand-navy">
                              Medical Specialties (Editable Demo)
                            </span>
                            <Link
                              to="/specialties"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-teal-dark hover:text-brand-blue transition-colors"
                            >
                              View All
                              <ArrowRight className="h-3 w-3" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-1.5">
                            {SPECIALTIES.map((dept) => (
                              <Link
                                key={dept.id}
                                to={`/specialties?dept=${dept.id}`}
                                className="rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-brand-sky-soft group"
                              >
                                <p className="text-sm font-semibold text-brand-ink group-hover:text-brand-blue transition-colors">
                                  {dept.name}
                                </p>
                                <p className="text-[11px] text-brand-muted line-clamp-1">
                                  {dept.editableTag}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={link.label}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-semibold tracking-wide transition-colors whitespace-nowrap ${
                    isActive ? 'text-brand-teal-dark' : 'text-brand-ink hover:text-brand-blue'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-brand-teal"
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right: Signature Phone Pill + Outlined Appointment Pill (matching reference!) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="inline-flex items-center gap-2.5 rounded-full bg-brand-blue pl-1.5 pr-4 py-1.5 text-white shadow-pill hover:bg-brand-navy transition-colors"
            title="Placeholder demo number — update before launch"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand-blue">
              <Phone className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-semibold tracking-tight whitespace-nowrap">
              {HOSPITAL_INFO.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={onOpenAppointment}
            className="group inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-brand-blue bg-white px-5 py-2 text-sm font-display font-semibold text-brand-navy hover:bg-brand-sky-soft transition-colors whitespace-nowrap"
          >
            <span>Appointment</span>
            <ArrowRight className="h-4 w-4 text-brand-blue transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Mobile/Tablet Hamburger */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenAppointment}
            className="hidden sm:inline-flex lg:hidden items-center gap-1.5 rounded-full border border-brand-blue bg-white px-4 py-2 text-xs font-semibold text-brand-blue"
          >
            Appointment
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-sky-border text-brand-navy hover:bg-brand-sky-soft transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden overflow-hidden border-t border-brand-sky-border bg-white shadow-lg"
          >
            <div className="px-5 py-5 space-y-1 max-h-[80vh] overflow-y-auto">
              {NAV_LINKS.map((link) =>
                link.hasDropdown ? (
                  <div key={link.label} className="border-b border-slate-100 pb-1">
                    <div className="flex items-center justify-between">
                      <Link
                        to={link.path}
                        className="flex-1 py-2.5 text-sm font-semibold text-brand-ink"
                      >
                        {link.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileDeptOpen((v) => !v)}
                        aria-label="Toggle specialties list"
                        className="p-2 text-brand-muted"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileDeptOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                    <AnimatePresence>
                      {mobileDeptOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden pl-3 pb-2 space-y-1"
                        >
                          {SPECIALTIES.map((dept) => (
                            <Link
                              key={dept.id}
                              to={`/specialties?dept=${dept.id}`}
                              className="block rounded-lg px-3 py-2 text-sm text-brand-muted hover:bg-brand-sky-soft hover:text-brand-blue"
                            >
                              {dept.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={link.label}
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `block border-b border-slate-100 py-3 text-sm font-semibold ${
                        isActive ? 'text-brand-teal-dark' : 'text-brand-ink'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )
              )}

              <div className="pt-4 flex flex-col gap-2.5">
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-pill"
                >
                  <Phone className="h-4 w-4" />
                  <span>{HOSPITAL_INFO.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenAppointment();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-brand-blue bg-white px-5 py-3 text-sm font-semibold text-brand-blue"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
