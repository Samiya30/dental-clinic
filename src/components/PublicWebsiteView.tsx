"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  Star, 
  CheckCircle2, 
  Smile, 
  Activity,
  ArrowRight,
  ChevronRight,
  Award,
  Layers,
  Heart,
  Zap,
  Info
} from 'lucide-react';
import { dentalServices } from '@/data/clinicData';
import InteractiveToothExplorer from '@/components/InteractiveToothExplorer';
import Floating3DTooth from '@/components/Floating3DTooth';
import { useDentalClinic } from '@/context/DentalClinicContext';

export default function PublicWebsiteView() {
  const { currentPatient, addAppointment, setActivePortal } = useDentalClinic();

  // Sub-navigation within public website to eliminate clutter
  const [activeSectionTab, setActiveSectionTab] = useState<'overview' | 'services' | 'tooth-explorer' | 'transformations' | 'book'>('overview');

  // Booking Form State
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [selectedService, setSelectedService] = useState('Single-Sitting Root Canal');
  const [selectedDate, setSelectedDate] = useState('2026-11-30');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [patientNotes, setPatientNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Before-After comparison slider state
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone) return;

    addAppointment({
      patientId: `P-${Math.floor(100 + Math.random() * 900)}`,
      patientName,
      patientPhone,
      date: selectedDate,
      time: selectedTime,
      service: selectedService,
      status: 'pending',
      fee: 1500,
      paid: false,
      notes: patientNotes
    });

    setBookingSuccess(true);
  };

  return (
    <div className="space-y-12 pb-24">
      {/* 1. SUB-NAVIGATION BAR - Eliminates heavy clutter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex items-center justify-between gap-4 overflow-x-auto pb-2 border-b border-slate-200/60 text-xs font-semibold">
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl">
            <button
              onClick={() => setActiveSectionTab('overview')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSectionTab === 'overview' ? 'bg-white text-teal-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Overview & Doctor
            </button>
            <button
              onClick={() => setActiveSectionTab('services')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSectionTab === 'services' ? 'bg-white text-teal-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Treatments ({dentalServices.length})
            </button>
            <button
              onClick={() => setActiveSectionTab('tooth-explorer')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSectionTab === 'tooth-explorer' ? 'bg-white text-teal-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              3D Tooth Explorer
            </button>
            <button
              onClick={() => setActiveSectionTab('transformations')}
              className={`px-4 py-2 rounded-xl transition ${
                activeSectionTab === 'transformations' ? 'bg-white text-teal-900 shadow-xs font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Smile Studio (Before/After)
            </button>
          </div>

          <button
            onClick={() => setActiveSectionTab('book')}
            className={`px-5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition ${
              activeSectionTab === 'book'
                ? 'bg-teal-700 text-white shadow-md'
                : 'bg-teal-50 text-teal-700 hover:bg-teal-100'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>

      {/* SECTION A: OVERVIEW & DOCTOR PROFILE */}
      {activeSectionTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-16"
        >
          {/* Hero Banner with Wellness Aesthetics */}
          <section className="relative overflow-hidden pt-6 pb-12">
            {/* Soft Ambient Background Blobs */}
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl pointer-events-none -z-10" />
            <div className="absolute top-20 right-1/4 w-96 h-96 bg-sky-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Hero Copy */}
                <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-bold shadow-xs"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-spin" />
                    <span>Next-Gen Painless Dentistry & Smile Architecture</span>
                  </motion.div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.12]">
                    Dental care that feels like a <span className="bg-gradient-to-r from-teal-600 via-sky-600 to-indigo-600 bg-clip-text text-transparent">peaceful sanctuary.</span>
                  </h1>

                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    Led by <strong className="text-slate-900 font-semibold">Dr. Anuradha Sharma</strong>, our clinic blends biomimetic micro-dentistry, dedicated anxiety comfort modes, and warm patient hospitality.
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                    <button
                      onClick={() => setActiveSectionTab('book')}
                      className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white font-bold text-sm shadow-xl shadow-teal-600/25 transition transform active:scale-95 flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Reserve Your Session</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setActivePortal('patient')}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm border border-slate-200 shadow-xs transition flex items-center justify-center gap-2"
                    >
                      <Smile className="w-4 h-4 text-teal-600" />
                      <span>Open "My Smile" Portal</span>
                    </button>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <div className="flex text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <span className="font-bold text-slate-800">4.9 / 5.0</span>
                      <span>(450+ Patients)</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>100% Painless Protocol</span>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Hero Card */}
                <div className="lg:col-span-5 relative space-y-6">
                  {/* Floating 3D Enamel Tooth Mascot */}
                  <Floating3DTooth />

                  <div className="relative mx-auto max-w-sm glass-panel rounded-3xl p-6 shadow-2xl space-y-5 animate-float-subtle">
                    {/* Floating Live Queue Badge */}
                    <div className="absolute -top-3.5 -right-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 animate-pulse" />
                      <span>Operatory: Active Now</span>
                    </div>

                    <div className="relative rounded-2xl overflow-hidden aspect-4/3 bg-slate-100 shadow-inner">
                      <img
                        src="https://images.unsplash.com/photo-1594824813589-9a250cf4fbf6?w=700&auto=format&fit=crop&q=80"
                        alt="Dr. Anuradha Sharma"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent flex items-end p-4">
                        <div className="text-white">
                          <p className="font-extrabold text-base leading-tight">Dr. Anuradha Sharma</p>
                          <p className="text-xs text-teal-200 font-medium">BDS - Dental Surgeon & Esthetics</p>
                        </div>
                      </div>
                    </div>

                    {/* Quick Stats Grid */}
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="bg-teal-50/80 p-2.5 rounded-2xl border border-teal-100">
                        <span className="block text-base font-black text-teal-800">12+</span>
                        <span className="text-[10px] text-slate-500 font-medium">Yrs Practice</span>
                      </div>
                      <div className="bg-sky-50/80 p-2.5 rounded-2xl border border-sky-100">
                        <span className="block text-base font-black text-sky-800">6,500+</span>
                        <span className="text-[10px] text-slate-500 font-medium">Happy Smiles</span>
                      </div>
                      <div className="bg-purple-50/80 p-2.5 rounded-2xl border border-purple-100">
                        <span className="block text-base font-black text-purple-800">0%</span>
                        <span className="text-[10px] text-slate-500 font-medium">Anxiety Tech</span>
                      </div>
                    </div>

                    <div className="p-3 bg-amber-50/80 rounded-2xl border border-amber-200/80 flex items-center gap-3">
                      <Award className="w-5 h-5 text-amber-600 shrink-0" />
                      <p className="text-[11px] text-amber-950 leading-snug">
                        Recipient of <strong>"Excellence in Patient-Centric Aesthetic Care"</strong> (Dental Council Forum).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Luxury Clinic Operatory & Smile Showcase Visual Gallery */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-black text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                    Clinic Tour & Visual Ambiance
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mt-2">
                    Inside Anuradha Dental Clinic, Sector 25 Panchkula
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Designed for serenity. Calming ambient lighting, ultra-modern German dental chairs, and zero-odor air filtration.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-teal-800 bg-teal-50/80 px-3 py-1.5 rounded-xl border border-teal-200">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <span>ISO 9001 Hygiene Certified</span>
                </div>
              </div>

              {/* Photo Showcase Grid with Hover Parallax Zoom */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group relative rounded-2xl overflow-hidden aspect-4/3 shadow-md border border-slate-200/80 bg-slate-900"
                >
                  <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80"
                    alt="Painless Operatory Chair"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] font-bold uppercase text-teal-300">Chairside Ergonomics</span>
                    <h4 className="font-extrabold text-sm">German Ergonomic Operatory Suite</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5">Acoustic dampening with ceiling screen projection for relaxed procedures.</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group relative rounded-2xl overflow-hidden aspect-4/3 shadow-md border border-slate-200/80 bg-slate-900"
                >
                  <img
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&auto=format&fit=crop&q=80"
                    alt="Intraoral Digital 3D Scanner"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] font-bold uppercase text-sky-300">Diagnostic Suite</span>
                    <h4 className="font-extrabold text-sm">Real-Time Intraoral 3D Scanner</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5">No messy goop impressions. 100% digital mouth mapping in 60 seconds.</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group relative rounded-2xl overflow-hidden aspect-4/3 shadow-md border border-slate-200/80 bg-slate-900"
                >
                  <img
                    src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&auto=format&fit=crop&q=80"
                    alt="Radiant Smile Result"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-4 text-white">
                    <span className="text-[10px] font-bold uppercase text-purple-300">Cosmetic Excellence</span>
                    <h4 className="font-extrabold text-sm">Ultra-Thin Handcrafted Veneers</h4>
                    <p className="text-[11px] text-slate-300 mt-0.5">Preserves 95% of natural enamel while restoring natural radiance.</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Quick Pillars Feature Row */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div 
                onClick={() => setActiveSectionTab('tooth-explorer')}
                className="glass-panel p-6 rounded-3xl cursor-pointer hover:border-teal-300 transition duration-300 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition">
                  🦷
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition">
                  3D Tooth Explorer
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Hover and inspect every tooth on the arch. Understand treatment options and diagnoses clearly before sitting in the chair.
                </p>
                <span className="text-xs font-bold text-teal-600 mt-3 flex items-center gap-1">
                  Explore Arch →
                </span>
              </div>

              <div 
                onClick={() => setActiveSectionTab('transformations')}
                className="glass-panel p-6 rounded-3xl cursor-pointer hover:border-teal-300 transition duration-300 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-700 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition">
                  ✨
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition">
                  Before / After Smile Studio
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Interactive split-slider comparing real ceramic veneers and orthodontic alignment performed by Dr. Anuradha.
                </p>
                <span className="text-xs font-bold text-sky-600 mt-3 flex items-center gap-1">
                  View Transformations →
                </span>
              </div>

              <div 
                onClick={() => setActivePortal('patient')}
                className="glass-panel p-6 rounded-3xl cursor-pointer hover:border-teal-300 transition duration-300 group"
              >
                <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition">
                  🌿
                </div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition">
                  Dental Anxiety Comfort Mode
                </h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Afraid of drilling or needles? Configure operatory music, pacing, and use our chairside 4-7-8 calming breathing helper.
                </p>
                <span className="text-xs font-bold text-purple-600 mt-3 flex items-center gap-1">
                  Discover Comfort Mode →
                </span>
              </div>
            </div>
          </section>
        </motion.div>
      )}

      {/* SECTION B: CLINICAL SERVICES & TREATMENTS */}
      {activeSectionTab === 'services' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8"
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-extrabold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Specialized Dental Procedures
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Gentle, Precision Care for Your Entire Family
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Every procedure is digitally mapped with intraoral scans, low-radiation imaging, and painless anesthetic techniques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dentalServices.map((service) => (
              <div
                key={service.id}
                className="glass-panel rounded-3xl p-6 border border-slate-200/80 hover:border-teal-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                      {service.category}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {service.duration}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {service.name}
                  </h3>

                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-slate-400 block">Est. Investment</span>
                    <span className="text-xs font-black text-slate-900">{service.priceRange}</span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedService(service.name);
                      setActiveSectionTab('book');
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-teal-700 text-white text-xs font-bold transition flex items-center gap-1"
                  >
                    <span>Book Session</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* SECTION C: 3D INTERACTIVE TOOTH MAP */}
      {activeSectionTab === 'tooth-explorer' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs uppercase font-extrabold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Interactive Patient Education
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
              Explore Your Teeth & Understand Every Step
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Select any tooth on the upper or lower arch to inspect conditions, restorative records, and doctor observations.
            </p>
          </div>

          <InteractiveToothExplorer teethData={currentPatient.teeth} />
        </motion.div>
      )}

      {/* SECTION D: BEFORE & AFTER SMILE STUDIO */}
      {activeSectionTab === 'transformations' && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="glass-dark rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="max-w-xl mb-8">
              <span className="text-xs uppercase font-extrabold text-teal-400 bg-teal-950 border border-teal-800 px-3 py-1 rounded-full">
                Smile Transformation Studio
              </span>
              <h2 className="text-3xl font-black mt-3 text-white">
                Real Patient Cases. Natural Smile Symmetry.
              </h2>
              <p className="text-xs text-slate-300 mt-2">
                Slide horizontally to compare the pre-treatment smile with the final aesthetic zirconia restoration delivered by Dr. Anuradha Sharma.
              </p>
            </div>

            {/* Split Comparison Slider */}
            <div className="relative max-w-3xl mx-auto aspect-16/9 rounded-3xl overflow-hidden select-none border border-white/20 shadow-2xl">
              {/* After Image */}
              <img
                src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=1200&auto=format&fit=crop&q=80"
                alt="After Transformation"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-emerald-500/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                AFTER (Finished Porcelain Arch)
              </div>

              {/* Before Image */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1200&auto=format&fit=crop&q=80"
                  alt="Before Transformation"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%' }}
                />
                <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  BEFORE (Crowding & Discoloration)
                </div>
              </div>

              {/* Divider handle */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl cursor-ew-resize z-20 flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-white text-slate-900 shadow-xl flex items-center justify-center font-bold text-xs border-2 border-teal-500">
                  ⟷
                </div>
              </div>

              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(Number(e.target.value))}
                aria-label="Before after slider"
                className="absolute inset-0 opacity-0 cursor-ew-resize z-30 w-full h-full"
              />
            </div>

            <p className="text-center text-xs text-slate-400 mt-4">
              Drag the center divider horizontally to compare the results.
            </p>
          </div>
        </motion.div>
      )}

      {/* SECTION E: SMART BOOKING & PRE-VISIT ASSISTANT */}
      {activeSectionTab === 'book' && (
        <motion.div
          id="book-appointment-section"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
        >
          <div className="glass-panel rounded-3xl p-8 sm:p-12 space-y-6">
            <div className="text-center max-w-lg mx-auto">
              <span className="text-xs uppercase font-extrabold text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                Simple Online Scheduling
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 mt-2">
                Book Your Consultation with Dr. Anuradha
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Receive instant confirmation, SMS reminder, and live queue access on your phone.
              </p>
            </div>

            {bookingSuccess ? (
              <div className="bg-emerald-50 rounded-2xl p-8 text-center border border-emerald-200 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-emerald-950">Appointment Successfully Scheduled!</h3>
                <p className="text-sm text-emerald-800 max-w-md mx-auto">
                  Thank you <strong>{patientName}</strong>. Your session for <strong>{selectedService}</strong> has been registered for <strong>{selectedDate} at {selectedTime}</strong>.
                </p>

                {/* Pre-Visit Checklist */}
                <div className="bg-white p-5 rounded-xl border border-emerald-200/80 text-left max-w-md mx-auto space-y-2 text-xs text-slate-700 shadow-xs">
                  <p className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-teal-600" /> Pre-Visit Checklist:
                  </p>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Brush and rinse before coming to the clinic.
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Carry previous dental X-rays or prescriptions if available.
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Have a light meal prior to extractions or root canal therapy.
                  </div>
                </div>

                <div className="pt-2 flex justify-center gap-3">
                  <button
                    onClick={() => setBookingSuccess(false)}
                    className="px-5 py-2.5 rounded-xl bg-teal-700 text-white font-bold text-xs"
                  >
                    Schedule Another
                  </button>
                  <button
                    onClick={() => setActivePortal('patient')}
                    className="px-5 py-2.5 rounded-xl bg-white border border-teal-300 text-teal-800 font-bold text-xs"
                  >
                    View in Patient Portal
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="e.g. Sonam Dixit"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Service Required</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  >
                    {dentalServices.map((s) => (
                      <option key={s.id} value={s.name}>{s.name} ({s.category})</option>
                    ))}
                    <option value="Emergency Toothache Relief">Emergency Toothache Relief</option>
                    <option value="General Oral Examination">General Oral Examination</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Preferred Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Preferred Time</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  >
                    <option value="10:00 AM">10:00 AM - Morning Slot</option>
                    <option value="11:15 AM">11:15 AM - Morning Slot</option>
                    <option value="12:30 PM">12:30 PM - Afternoon Slot</option>
                    <option value="04:30 PM">04:30 PM - Evening Slot</option>
                    <option value="06:00 PM">06:00 PM - Evening Slot</option>
                    <option value="07:15 PM">07:15 PM - Late Evening Slot</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Any Dental Fear / Concerns?</label>
                  <input
                    type="text"
                    value={patientNotes}
                    onChange={(e) => setPatientNotes(e.target.value)}
                    placeholder="e.g. Mild pain in molar, anxious about needles"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white"
                  />
                </div>

                <div className="md:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white font-bold text-sm shadow-lg shadow-teal-600/20 transition transform active:scale-98"
                  >
                    Confirm Booking with Dr. Anuradha Sharma
                  </button>
                  <p className="text-[11px] text-slate-400 text-center mt-2">
                    🔒 No spam. Instant WhatsApp confirmation with Google Maps direction.
                  </p>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      )}

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 border-t border-slate-200/60 text-slate-500 text-xs">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-extrabold text-slate-900 text-sm mb-2">Anuradha Dental Clinic</h4>
            <p className="leading-relaxed">
              Boutique clinical practice founded and personally directed by Dr. Anuradha Sharma. Dedicated to gentle, biomimetic oral care.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">Practice Timings</h4>
            <p>Monday – Saturday: 09:30 AM – 08:00 PM</p>
            <p className="mt-1">Sunday: 10:00 AM – 02:00 PM (Emergency)</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">Clinic Location</h4>
            <p>SCO 42, First Floor, Central Health Square</p>
            <p className="mt-1">Sector 25, Panchkula</p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">Contact</h4>
            <p className="font-bold text-slate-800">+91 98765 43210</p>
            <p className="mt-1">care@anuradhadental.in</p>
          </div>
        </div>
        <div className="text-center py-4 border-t border-slate-100 text-slate-400">
          © 2026 Anuradha Dental Clinic. All Rights Reserved. Crafted for Dr. Anuradha Sharma.
        </div>
      </footer>
    </div>
  );
}
