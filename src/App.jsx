import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import TopBar from './components/layout/TopBar';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingActions from './components/layout/FloatingActions';
import ScrollToTop from './components/layout/ScrollToTop';
import AppointmentModal from './components/appointment/AppointmentModal';
import DoctorModal from './components/ui/DoctorModal';
import Toast from './components/ui/Toast';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SpecialtiesPage from './pages/SpecialtiesPage';
import DoctorsPage from './pages/DoctorsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import AppointmentPage from './pages/AppointmentPage';

function AnimatedRoutes({ onOpenAppointment, onSelectDoctor, onNotify }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22 }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route
            path="/"
            element={
              <HomePage
                onOpenAppointment={() => onOpenAppointment(null)}
                onSelectDoctor={onSelectDoctor}
              />
            }
          />
          <Route
            path="/about"
            element={<AboutPage onOpenAppointment={() => onOpenAppointment(null)} />}
          />
          <Route
            path="/specialties"
            element={<SpecialtiesPage onOpenAppointment={() => onOpenAppointment(null)} />}
          />
          <Route
            path="/doctors"
            element={
              <DoctorsPage
                onSelectDoctor={onSelectDoctor}
                onOpenAppointment={onOpenAppointment}
              />
            }
          />
          <Route
            path="/facilities"
            element={<FacilitiesPage onOpenAppointment={() => onOpenAppointment(null)} />}
          />
          <Route
            path="/gallery"
            element={<GalleryPage onOpenAppointment={() => onOpenAppointment(null)} />}
          />
          <Route
            path="/contact"
            element={
              <ContactPage
                onOpenAppointment={() => onOpenAppointment(null)}
                onNotify={onNotify}
              />
            }
          />
          <Route
            path="/appointment"
            element={<AppointmentPage onNotify={onNotify} />}
          />
          <Route
            path="*"
            element={
              <HomePage
                onOpenAppointment={() => onOpenAppointment(null)}
                onSelectDoctor={onSelectDoctor}
              />
            }
          />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [preselectedDoctor, setPreselectedDoctor] = useState(null);
  const [activeDoctor, setActiveDoctor] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = useCallback((payload) => {
    setToast({ id: Date.now(), ...payload });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4800);
    return () => clearTimeout(t);
  }, [toast]);

  const openAppointment = useCallback((doctor = null) => {
    setPreselectedDoctor(doctor);
    setAppointmentOpen(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-brand-ink">
          <TopBar />
          <Navbar onOpenAppointment={() => openAppointment(null)} />
          <AnimatedRoutes
            onOpenAppointment={openAppointment}
            onSelectDoctor={setActiveDoctor}
            onNotify={notify}
          />
          <Footer onOpenAppointment={() => openAppointment(null)} />
          <FloatingActions
            onOpenAppointment={() => openAppointment(null)}
            onNotify={notify}
          />
          <AppointmentModal
            open={appointmentOpen}
            onClose={() => setAppointmentOpen(false)}
            preselectedDoctor={preselectedDoctor}
            onNotify={notify}
          />
          <DoctorModal
            doctor={activeDoctor}
            onClose={() => setActiveDoctor(null)}
            onBook={(doc) => openAppointment(doc)}
          />
          <Toast toast={toast} onClose={() => setToast(null)} />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
