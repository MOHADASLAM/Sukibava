import React from 'react';
import HeroSection from '../components/home/HeroSection';
import HighlightsStrip from '../components/home/HighlightsStrip';
import AboutPreview from '../components/home/AboutPreview';
import SpecialtiesSection from '../components/home/SpecialtiesSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import DoctorsPreview from '../components/home/DoctorsPreview';
import FacilitiesPreview from '../components/home/FacilitiesPreview';
import TestimonialsSlider from '../components/home/TestimonialsSlider';
import AppointmentCTA from '../components/home/AppointmentCTA';

export default function HomePage({ onOpenAppointment, onSelectDoctor }) {
  return (
    <>
      <HeroSection onOpenAppointment={onOpenAppointment} />
      <HighlightsStrip />
      <AboutPreview />
      <SpecialtiesSection />
      <WhyChooseUs />
      <DoctorsPreview onSelectDoctor={onSelectDoctor} />
      <FacilitiesPreview />
      <TestimonialsSlider />
      <AppointmentCTA onOpenAppointment={onOpenAppointment} />
    </>
  );
}
