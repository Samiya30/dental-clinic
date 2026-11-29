"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDentalClinic } from '@/context/DentalClinicContext';
import { 
  Sparkles, 
  User, 
  Stethoscope, 
  Heart, 
  Phone, 
  MapPin, 
  Calendar,
  ChevronDown,
  Activity,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function Header() {
  const { activePortal, setActivePortal, currentPatient, patients, setCurrentPatientId } = useDentalClinic();
  const [patientSelectorOpen, setPatientSelectorOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 transition-all duration-300">
      {/* Top Quiet Micro Status Line */}
      <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-indigo-950 text-slate-200 text-[11px] px-4 py-1.5 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-teal-300 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Operatory Open Today: 09:30 AM – 08:00 PM
            </span>
            <span className="hidden sm:inline text-slate-400 font-light">•</span>
            <span className="hidden sm:inline text-slate-300 font-light flex items-center gap-1">
              <MapPin className="w-3 h-3 text-teal-400" /> Sector 25, Panchkula
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="tel:+919876543210" 
              className="text-slate-300 hover:text-white flex items-center gap-1.5 transition text-[11px]"
            >
              <Phone className="w-3 h-3 text-teal-300" />
              <span className="hidden sm:inline text-slate-400">Emergency Call:</span>
              <span className="font-semibold text-white">+91 98765 43210</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Nav */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          {/* Logo & Clinician Identity */}
          <div 
            onClick={() => setActivePortal('public')} 
            className="flex items-center gap-3.5 cursor-pointer group select-none"
          >
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500 via-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/20 group-hover:scale-105 transition duration-300">
                <span className="text-white font-black text-xl tracking-tighter">A</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-2.5 h-2.5 text-teal-600" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-lg tracking-tight group-hover:text-teal-700 transition">
                  Anuradha Dental Clinic
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-teal-50 text-teal-800 rounded-full border border-teal-200/70 hidden sm:inline-block">
                  Care Studio
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Chief Specialist: <span className="text-slate-800 font-semibold">Dr. Anuradha Sharma</span> (BDS)
              </p>
            </div>
          </div>

          {/* Central Pill Portal Switcher */}
          <nav className="hidden lg:flex items-center p-1 bg-slate-100/90 rounded-2xl border border-slate-200/80 shadow-inner">
            <button
              onClick={() => setActivePortal('public')}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                activePortal === 'public'
                  ? 'text-teal-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {activePortal === 'public' && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white rounded-xl shadow-xs"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                Clinic Website
              </span>
            </button>

            <button
              onClick={() => setActivePortal('patient')}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                activePortal === 'patient'
                  ? 'text-sky-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {activePortal === 'patient' && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white rounded-xl shadow-xs"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-sky-600" />
                My Smile Portal
              </span>
            </button>

            <button
              onClick={() => setActivePortal('dentist')}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                activePortal === 'dentist'
                  ? 'text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {activePortal === 'dentist' && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-slate-900 rounded-xl shadow-xs"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5 text-amber-400" />
                Dentist Dashboard
              </span>
            </button>

            <button
              onClick={() => setActivePortal('doctor-life')}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center gap-2 ${
                activePortal === 'doctor-life'
                  ? 'text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {activePortal === 'doctor-life' && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 rounded-xl shadow-xs"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-purple-300" />
                Doctor's Sanctuary
              </span>
            </button>
          </nav>

          {/* Right Action / Patient Switcher */}
          <div className="flex items-center gap-3">
            {activePortal === 'patient' && (
              <div className="relative">
                <button
                  onClick={() => setPatientSelectorOpen(!patientSelectorOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-2xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-semibold text-slate-800 transition"
                >
                  <img
                    src={currentPatient.avatar}
                    alt={currentPatient.name}
                    className="w-6 h-6 rounded-full object-cover ring-1 ring-white"
                  />
                  <span className="hidden sm:inline">{currentPatient.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </button>

                <AnimatePresence>
                  {patientSelectorOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-100 p-2 z-50"
                    >
                      <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400">
                        Switch Demo Patient
                      </div>
                      {patients.map(p => (
                        <button
                          key={p.id}
                          onClick={() => {
                            setCurrentPatientId(p.id);
                            setPatientSelectorOpen(false);
                          }}
                          className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs transition ${
                            p.id === currentPatient.id ? 'bg-teal-50 text-teal-900 font-bold' : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <img src={p.avatar} alt={p.name} className="w-7 h-7 rounded-full object-cover" />
                            <div>
                              <div>{p.name}</div>
                              <div className="text-[10px] text-slate-400">{p.id}</div>
                            </div>
                          </div>
                          {p.id === currentPatient.id && <Check className="w-3.5 h-3.5 text-teal-600" />}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {activePortal === 'public' && (
              <button
                onClick={() => {
                  const el = document.getElementById('book-appointment-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 transition transform active:scale-95"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Consultation</span>
              </button>
            )}

            {/* Mobile View Toggle */}
            <div className="lg:hidden flex items-center p-1 bg-slate-100 rounded-xl">
              <button
                onClick={() => setActivePortal('public')}
                className={`p-1.5 rounded-lg ${activePortal === 'public' ? 'bg-white text-teal-700 shadow-xs' : 'text-slate-500'}`}
              >
                <Sparkles className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActivePortal('patient')}
                className={`p-1.5 rounded-lg ${activePortal === 'patient' ? 'bg-white text-sky-700 shadow-xs' : 'text-slate-500'}`}
              >
                <User className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActivePortal('dentist')}
                className={`p-1.5 rounded-lg ${activePortal === 'dentist' ? 'bg-slate-900 text-amber-400 shadow-xs' : 'text-slate-500'}`}
              >
                <Stethoscope className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActivePortal('doctor-life')}
                className={`p-1.5 rounded-lg ${activePortal === 'doctor-life' ? 'bg-purple-700 text-white shadow-xs' : 'text-slate-500'}`}
              >
                <Heart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
