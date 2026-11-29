"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDentalClinic } from '@/context/DentalClinicContext';
import { 
  Smile, 
  Calendar, 
  Clock, 
  CreditCard, 
  Sparkles, 
  Heart, 
  CheckCircle2, 
  ShieldCheck, 
  Flame, 
  Volume2, 
  Wind, 
  AlertCircle,
  Download,
  Info,
  Check
} from 'lucide-react';
import InteractiveToothExplorer from '@/components/InteractiveToothExplorer';

export default function PatientPortalView() {
  const { currentPatient, appointments, treatmentPlans, toggleHabit, updateComfortPreferences } = useDentalClinic();

  const [activeTab, setActiveTab] = useState<'overview' | 'tooth-map' | 'journey' | 'comfort-mode' | 'habits' | 'passport'>('overview');
  const [breathingActive, setBreathingActive] = useState(false);

  const triggersList = [
    "Drill sound and vibration",
    "Fear of injections/needles",
    "Gag reflex during impressions",
    "Lying completely flat on back",
    "Past negative dental trauma"
  ];

  const handleToggleTrigger = (trigger: string) => {
    const existing = currentPatient.comfortPreferences?.triggers || [];
    const updated = existing.includes(trigger)
      ? existing.filter(t => t !== trigger)
      : [...existing, trigger];

    updateComfortPreferences(currentPatient.id, {
      fearLevel: currentPatient.comfortPreferences?.fearLevel || 'medium',
      triggers: updated,
      preferredMusic: currentPatient.comfortPreferences?.preferredMusic || 'Acoustic Calm',
      prefersExplanationFirst: currentPatient.comfortPreferences?.prefersExplanationFirst ?? true,
      requestCalmingBreaks: currentPatient.comfortPreferences?.requestCalmingBreaks ?? true
    });
  };

  const patientAppointments = appointments.filter(a => a.patientId === currentPatient.id || a.patientPhone === currentPatient.phone);
  const patientPlans = treatmentPlans.filter(tp => tp.patientId === currentPatient.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Patient Welcome Glass Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden border border-teal-200/60 shadow-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <img 
              src={currentPatient.avatar} 
              alt={currentPatient.name} 
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-white shadow-md"
            />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{currentPatient.name}</h1>
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200">
                  ID: {currentPatient.id}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                Blood Group: <strong className="text-slate-800">{currentPatient.bloodGroup}</strong> • Age: {currentPatient.age} yrs • Primary Clinician: <strong className="text-teal-800">Dr. Anuradha Sharma</strong>
              </p>
            </div>
          </div>

          {/* Live Clinic Queue Position Pill */}
          <div className="glass-card rounded-2xl p-4 text-center sm:text-right border border-teal-100">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Live Clinic Queue Position</span>
            <div className="text-base font-black mt-1 flex items-center justify-center sm:justify-end gap-2 text-slate-900">
              {currentPatient.queueStatus === 'with-doctor' ? (
                <>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-emerald-700">Currently in Dental Chair</span>
                </>
              ) : currentPatient.queueStatus === 'waiting' ? (
                <>
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span className="text-amber-700">Waiting Lounge (#2 • ~12 mins)</span>
                </>
              ) : (
                <span className="text-slate-500 font-medium text-xs">No active waiting ticket today</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200/70">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'overview' ? 'bg-teal-700 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Smile className="w-3.5 h-3.5" />
          <span>My Overview</span>
        </button>

        <button
          onClick={() => setActiveTab('tooth-map')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'tooth-map' ? 'bg-teal-700 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>My Tooth Map</span>
        </button>

        <button
          onClick={() => setActiveTab('journey')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'journey' ? 'bg-teal-700 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Treatment Journey</span>
        </button>

        <button
          onClick={() => setActiveTab('comfort-mode')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'comfort-mode' ? 'bg-purple-700 text-white shadow-xs' : 'bg-purple-50 text-purple-700 hover:bg-purple-100'
          }`}
        >
          <Heart className="w-3.5 h-3.5" />
          <span>Anxiety Comfort Mode</span>
        </button>

        <button
          onClick={() => setActiveTab('habits')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'habits' ? 'bg-amber-600 text-white shadow-xs' : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
          }`}
        >
          <Flame className="w-3.5 h-3.5" />
          <span>Smile Streaks ({currentPatient.habits.streakDays}d)</span>
        </button>

        <button
          onClick={() => setActiveTab('passport')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center gap-2 ${
            activeTab === 'passport' ? 'bg-sky-700 text-white shadow-xs' : 'bg-sky-50 text-sky-800 hover:bg-sky-100'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Dental Passport</span>
        </button>
      </div>

      {/* TAB CONTENT: WITH ANIMATION */}
      <AnimatePresence mode="wait">
        {activeTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Quick Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="glass-panel p-5 rounded-2xl">
                <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Next Session</span>
                <p className="text-base font-black text-slate-900 mt-1">Today, 10:30 AM</p>
                <p className="text-xs text-teal-700 font-semibold mt-0.5">Rotary RCT (Tooth 26)</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl">
                <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Active Plan</span>
                <p className="text-base font-black text-slate-900 mt-1">Stage 2 of 4</p>
                <p className="text-xs text-sky-700 font-semibold mt-0.5">Restoration & Arch</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl">
                <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Smile Habit Streak</span>
                <div className="flex items-center gap-1.5 mt-1">
                  <Flame className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <span className="text-base font-black text-amber-600">{currentPatient.habits.streakDays} Consecutive Days</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">Top 5% healthy patient streak</p>
              </div>

              <div className="glass-panel p-5 rounded-2xl">
                <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Next Hygiene Recall</span>
                <p className="text-base font-black text-slate-900 mt-1">May 2027</p>
                <p className="text-[11px] text-slate-400 mt-0.5">Automatic WhatsApp recall</p>
              </div>
            </div>

            {/* Active Care from Dr. Anuradha */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-600" />
                Active Clinical Treatment Plan
              </h3>

              {patientPlans.map((plan) => (
                <div key={plan.id} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200/80 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-sm">{plan.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Teeth: {plan.teethInvolved.map(t => `#${t}`).join(', ')} • Financial: ₹{plan.paidAmount.toLocaleString()} paid of ₹{plan.totalCost.toLocaleString()}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-teal-50 text-teal-800 rounded-full text-xs font-bold border border-teal-200 self-start">
                      Active In-Progress
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                    {plan.stages.map((st, i) => (
                      <div key={i} className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1 shadow-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold uppercase text-slate-400">Step 0{i + 1}</span>
                          {st.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                          {st.status === 'in-progress' && <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping" />}
                        </div>
                        <p className="text-xs font-bold text-slate-900">{st.title}</p>
                        <span className={`text-[10px] font-bold uppercase block ${
                          st.status === 'completed' ? 'text-emerald-600' : st.status === 'in-progress' ? 'text-teal-600' : 'text-slate-400'
                        }`}>
                          {st.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'tooth-map' && (
          <motion.div
            key="tooth-map"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <InteractiveToothExplorer teethData={currentPatient.teeth} />
          </motion.div>
        )}

        {activeTab === 'journey' && (
          <motion.div
            key="journey"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900">Your Complete Treatment Journey</h3>
              <p className="text-xs text-slate-500 mt-1">
                At Anuradha Dental Clinic, we practice complete transparency. Always know what is finished and what comes next.
              </p>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-teal-200 space-y-8">
              <div className="relative">
                <span className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs font-bold shadow-md">
                  ✓
                </span>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Phase 1 • Nov 15, 2026</span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">High-Resolution Digital Scan & Intraoral Camera Assessment</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Periodontal evaluation and diagnostic mapping for Tooth #26 deep distal pulpitis and #11 minor incisal wear.
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold shadow-md animate-pulse">
                  ●
                </span>
                <div className="bg-teal-50/80 p-4 rounded-2xl border border-teal-200">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-teal-800 uppercase">Phase 2 • Today, Nov 29 (In Progress)</span>
                    <span className="text-xs font-bold text-teal-800 bg-white px-2.5 py-0.5 rounded-full border border-teal-200">Under Care</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">Rotary Endodontic Therapy (Tooth 26)</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Bio-mechanical rotary canal shaping with apex locators and antibiotic bioceramic dressing.
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -left-[31px] sm:-left-[39px] top-1 w-6 h-6 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center text-xs font-bold">
                  3
                </span>
                <div className="bg-white p-4 rounded-2xl border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Phase 3 • Scheduled Dec 05, 2026</span>
                  <h4 className="text-sm font-bold text-slate-800 mt-0.5">Monolithic Zirconia Crown Placement</h4>
                  <p className="text-xs text-slate-500 mt-1">
                    CAD-CAM precision milled crown customized to exact shade (Shade A2 with natural incisal translucency).
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'comfort-mode' && (
          <motion.div
            key="comfort-mode"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-8"
          >
            <div className="max-w-2xl">
              <span className="text-xs uppercase font-extrabold text-purple-700 bg-purple-100 px-3 py-1 rounded-full border border-purple-200">
                Patient Serenity Protocol
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-2">
                "Make My Visit Comfortable"
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Select your anxiety triggers below. Dr. Anuradha Sharma and our clinical team will configure the operatory specifically for you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Triggers */}
              <div className="bg-white/90 p-6 rounded-2xl border border-purple-100 space-y-4 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-purple-600" />
                  Select What Triggers Anxiety:
                </h4>

                <div className="space-y-2">
                  {triggersList.map((trig) => {
                    const selected = (currentPatient.comfortPreferences?.triggers || []).includes(trig);
                    return (
                      <button
                        key={trig}
                        onClick={() => handleToggleTrigger(trig)}
                        className={`w-full text-left p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition ${
                          selected 
                            ? 'bg-purple-50 border-purple-300 text-purple-900 font-bold' 
                            : 'border-slate-200 hover:border-purple-200 text-slate-600'
                        }`}
                      >
                        <span>{trig}</span>
                        {selected ? <CheckCircle2 className="w-4 h-4 text-purple-600" /> : <span className="w-4 h-4 rounded-full border border-slate-300" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4-7-8 Breathing Calming Helper */}
              <div className="space-y-6">
                <div className="glass-dark text-white p-6 rounded-3xl shadow-xl text-center space-y-4">
                  <div className="flex items-center justify-center gap-2 text-purple-200 text-xs font-semibold">
                    <Wind className="w-4 h-4" />
                    <span>Calm-Down 4-7-8 Breathing Helper</span>
                  </div>

                  <div className="w-24 h-24 mx-auto rounded-full bg-purple-500/20 border-2 border-purple-400 flex items-center justify-center animate-pulse-glow">
                    <span className="text-xs font-black text-white uppercase tracking-wider">
                      {breathingActive ? 'Breathe' : 'Relax'}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 max-w-xs mx-auto">
                    Inhale gently for 4s, hold for 7s, exhale slowly for 8s to soothe your nervous system.
                  </p>

                  <button
                    onClick={() => setBreathingActive(!breathingActive)}
                    className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl text-xs font-bold transition shadow-md"
                  >
                    {breathingActive ? 'Stop Exercise' : 'Start Calming Breathing'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'habits' && (
          <motion.div
            key="habits"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase font-extrabold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  Daily Smile Gamification
                </span>
                <h3 className="text-2xl font-black text-slate-900 mt-2">
                  Smile Streaks Habit Tracker
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Keep your teeth clean between checkups. Tap habits to log consistency and earn clinic rewards.
                </p>
              </div>

              <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-4 py-2 rounded-2xl">
                <Flame className="w-6 h-6 text-amber-500 fill-amber-500 animate-bounce" />
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase block">Current Streak</span>
                  <span className="text-lg font-black text-amber-800">{currentPatient.habits.streakDays} Consecutive Days</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div 
                onClick={() => toggleHabit(currentPatient.id, 'morningBrushing')}
                className={`p-5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                  currentPatient.habits.morningBrushing 
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950 shadow-xs' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div>
                  <h4 className="font-bold text-sm">Morning 2-Min Brush</h4>
                  <p className="text-xs opacity-75 mt-0.5">Gentle circular brushing</p>
                </div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${
                  currentPatient.habits.morningBrushing ? 'bg-emerald-600 text-white' : 'border border-slate-300'
                }`}>
                  {currentPatient.habits.morningBrushing ? '✓' : ''}
                </div>
              </div>

              <div 
                onClick={() => toggleHabit(currentPatient.id, 'nightBrushing')}
                className={`p-5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                  currentPatient.habits.nightBrushing 
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950 shadow-xs' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div>
                  <h4 className="font-bold text-sm">Night Bedtime Brush</h4>
                  <p className="text-xs opacity-75 mt-0.5">Prevents nocturnal plaque acids</p>
                </div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${
                  currentPatient.habits.nightBrushing ? 'bg-emerald-600 text-white' : 'border border-slate-300'
                }`}>
                  {currentPatient.habits.nightBrushing ? '✓' : ''}
                </div>
              </div>

              <div 
                onClick={() => toggleHabit(currentPatient.id, 'flossing')}
                className={`p-5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                  currentPatient.habits.flossing 
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950 shadow-xs' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div>
                  <h4 className="font-bold text-sm">Interdental Floss</h4>
                  <p className="text-xs opacity-75 mt-0.5">Cleans surfaces brushes miss</p>
                </div>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${
                  currentPatient.habits.flossing ? 'bg-emerald-600 text-white' : 'border border-slate-300'
                }`}>
                  {currentPatient.habits.flossing ? '✓' : ''}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'passport' && (
          <motion.div
            key="passport"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-teal-600" />
                  <h3 className="text-xl font-bold text-slate-900">Official Patient Dental Passport</h3>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Authenticated clinical dental records authenticated by Dr. Anuradha Sharma.
                </p>
              </div>

              <button
                onClick={() => alert("Downloading encrypted signed Dental Passport PDF...")}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-2 self-start shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Signed PDF</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-3">
                <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Clinical Summary</span>
                <p className="text-slate-700 leading-relaxed font-medium">
                  Patient Rohan Kapoor (ID: {currentPatient.id}) has completed periodontal debridement and endodontic restoration adhering to ISO 9001 biocompatible standards.
                </p>
                <div className="flex gap-2 pt-2">
                  <span className="px-2.5 py-1 bg-rose-50 text-rose-800 font-bold rounded-lg border border-rose-200">
                    ⚠️ Allergy: Penicillin
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200/80 space-y-2">
                <span className="text-[10px] font-bold uppercase text-teal-900 block tracking-wider">Authenticated Restorations</span>
                <div className="space-y-1.5">
                  <div className="flex justify-between bg-white p-2 rounded-lg border border-teal-100">
                    <span className="font-semibold text-slate-800">Tooth 17 • Composite Restoration</span>
                    <span className="text-teal-700 font-bold">Jan 2024</span>
                  </div>
                  <div className="flex justify-between bg-white p-2 rounded-lg border border-teal-100">
                    <span className="font-semibold text-slate-800">Tooth 16 • 3M Lava Zirconia Crown</span>
                    <span className="text-teal-700 font-bold">Aug 2024</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
