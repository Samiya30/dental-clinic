"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDentalClinic } from '@/context/DentalClinicContext';
import { 
  Calendar, 
  Clock, 
  CreditCard, 
  Sparkles, 
  FileText, 
  Bot, 
  Check, 
  Search,
  Filter,
  Users,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import InteractiveToothExplorer from '@/components/InteractiveToothExplorer';
import { ToothData } from '@/types/dental';

export default function DentistDashboardView() {
  const { 
    patients, 
    appointments, 
    treatmentPlans, 
    updateAppointmentStatus, 
    updatePatientQueue,
    updateToothStatus,
    currentPatient,
    setCurrentPatientId
  } = useDentalClinic();

  const [activeSection, setActiveSection] = useState<'overview' | 'queue' | 'charting' | 'treatment-builder' | 'billing' | 'ai-assistant'>('overview');
  const [selectedToothForEdit, setSelectedToothForEdit] = useState<ToothData | null>(null);
  const [newToothStatus, setNewToothStatus] = useState<ToothData['status']>('treatment');
  const [procedureTitle, setProcedureTitle] = useState('');
  const [procedureNotes, setProcedureNotes] = useState('');

  // AI Assistant State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Search
  const [searchQuery, setSearchQuery] = useState('');

  const handleUpdateTooth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedToothForEdit) return;

    updateToothStatus(
      currentPatient.id, 
      selectedToothForEdit.id, 
      newToothStatus, 
      procedureTitle || selectedToothForEdit.treatmentName, 
      procedureNotes || selectedToothForEdit.notes
    );
    alert(`Tooth #${selectedToothForEdit.id} updated successfully for ${currentPatient.name}.`);
  };

  const handleAiAsk = (prompt: string) => {
    setIsAiThinking(true);
    setAiResponse(null);

    setTimeout(() => {
      setIsAiThinking(false);
      const query = prompt.toLowerCase();
      if (query.includes('unconfirmed') || query.includes('pending')) {
        setAiResponse("Dr. Anuradha, you have 1 pending appointment today: Aarav Sharma (Pediatric checkup at 04:00 PM). All other 4 appointments are confirmed.");
      } else if (query.includes('follow') || query.includes('recall')) {
        setAiResponse("Follow-up summary: Rohan Kapoor needs Tooth 26 crown cementation in 6 days. Vikram Malhotra's CBCT implant scan is ready for review.");
      } else if (query.includes('inventory') || query.includes('material')) {
        setAiResponse("Inventory alert: Bioceramic Root Canal Sealer is at 2 units (low stock threshold). 3M Filtek Composite Syringes (A2/A3) are well stocked.");
      } else {
        setAiResponse(`Clinic Intelligence Summary: Total 5 patients scheduled today. 1 in dental operatory (Rohan Kapoor), 2 in waiting lounge. Expected daily clinical collection: ₹9,500. No medical emergencies flagged.`);
      }
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Clinician Top Executive Bar */}
      <div className="glass-dark rounded-3xl p-6 sm:p-8 text-white shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-lg">
              Chief Doctor Console
            </span>
            <span className="text-xs text-slate-400 font-mono">Operatory #1 (Sector 25 Panchkula Practice)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black mt-2 tracking-tight">
            Dr. Anuradha Sharma's Clinical Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Chairside control, live waiting-lounge flow, two-digit dental charting, and clinic billing.
          </p>
        </div>

        {/* Quick Numbers */}
        <div className="flex items-center gap-3">
          <div className="bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3 rounded-2xl text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider">Scheduled Today</span>
            <span className="text-xl font-black text-amber-300">{appointments.length} Patients</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3 rounded-2xl text-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider">In Clinic</span>
            <span className="text-xl font-black text-emerald-400">
              {patients.filter(p => p.queueStatus === 'with-doctor' || p.queueStatus === 'waiting').length}
            </span>
          </div>
        </div>
      </div>

      {/* Clean Navigation Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200/70">
        <button
          onClick={() => setActiveSection('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
            activeSection === 'overview' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Today's Lineup</span>
        </button>

        <button
          onClick={() => setActiveSection('queue')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
            activeSection === 'queue' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Live Reception Board</span>
        </button>

        <button
          onClick={() => setActiveSection('charting')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
            activeSection === 'charting' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Clinical Tooth Charting</span>
        </button>

        <button
          onClick={() => setActiveSection('treatment-builder')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
            activeSection === 'treatment-builder' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Treatment Plan Builder</span>
        </button>

        <button
          onClick={() => setActiveSection('billing')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
            activeSection === 'billing' ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span>UPI & GST Billing</span>
        </button>

        <button
          onClick={() => setActiveSection('ai-assistant')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 whitespace-nowrap ${
            activeSection === 'ai-assistant' ? 'bg-indigo-700 text-white shadow-xs' : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
          }`}
        >
          <Bot className="w-3.5 h-3.5" />
          <span>AI Clinic Copilot</span>
        </button>
      </div>

      {/* SECTION CONTENT */}
      <AnimatePresence mode="wait">
        {activeSection === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Today's Schedule Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Today's Appointment Schedule</h3>
                  <p className="text-xs text-slate-500">1-click status updates, open patient chart, or mark procedures completed.</p>
                </div>

                <input
                  type="text"
                  placeholder="Filter by patient name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="px-4 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="divide-y divide-slate-100">
                {appointments
                  .filter(a => a.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || a.patientPhone.includes(searchQuery))
                  .map((apt) => (
                    <div key={apt.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/80 p-3 rounded-2xl transition">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center font-mono font-bold text-xs text-slate-700 shrink-0">
                          <span>{apt.time.split(' ')[0]}</span>
                          <span className="text-[9px] uppercase text-slate-400">{apt.time.split(' ')[1]}</span>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-slate-900 text-sm">{apt.patientName}</h4>
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                              {apt.patientPhone}
                            </span>
                          </div>
                          <p className="text-xs text-teal-700 font-semibold mt-0.5">{apt.service}</p>
                          {apt.notes && (
                            <p className="text-[11px] text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded-md mt-1 inline-block border border-amber-200/60">
                              💡 {apt.notes}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <span className="text-xs font-black text-slate-900">₹{apt.fee.toLocaleString()}</span>
                        
                        {apt.status === 'confirmed' ? (
                          <button
                            onClick={() => updateAppointmentStatus(apt.id, 'completed')}
                            className="px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition flex items-center gap-1 border border-emerald-200"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Done</span>
                          </button>
                        ) : (
                          <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium">
                            {apt.status}
                          </span>
                        )}

                        <button
                          onClick={() => {
                            const matchedPatient = patients.find(p => p.phone === apt.patientPhone || p.name === apt.patientName);
                            if (matchedPatient) setCurrentPatientId(matchedPatient.id);
                            setActiveSection('charting');
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition"
                        >
                          Open Chart
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === 'queue' && (
          <motion.div
            key="queue"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900">Live Reception & Waiting Lounge Kanban</h3>
              <p className="text-xs text-slate-500 mt-1">
                Synchronized with patients' mobile phones. Click to advance patients from waiting room to dental chair.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Waiting Lounge */}
              <div className="bg-amber-50/70 p-5 rounded-2xl border border-amber-200/80 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> In Waiting Lounge
                  </h4>
                  <span className="text-xs font-bold text-amber-800 bg-white px-2.5 py-0.5 rounded-full border border-amber-200">
                    {patients.filter(p => p.queueStatus === 'waiting').length} Patients
                  </span>
                </div>

                <div className="space-y-3">
                  {patients.filter(p => p.queueStatus === 'waiting').map((p) => (
                    <div key={p.id} className="bg-white p-4 rounded-xl border border-amber-200/70 shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs">{p.name}</span>
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md">
                          Wait: ~{p.estimatedWaitMinutes || 15}m
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">{p.phone}</p>
                      <button
                        onClick={() => updatePatientQueue(p.id, 'with-doctor')}
                        className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition"
                      >
                        Call to Operatory Chair →
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* With Doctor in Chair */}
              <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200/80 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" /> Chairside (In Operatory)
                  </h4>
                  <span className="text-xs font-bold text-emerald-800 bg-white px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {patients.filter(p => p.queueStatus === 'with-doctor').length} Active
                  </span>
                </div>

                <div className="space-y-3">
                  {patients.filter(p => p.queueStatus === 'with-doctor').map((p) => (
                    <div key={p.id} className="bg-white p-4 rounded-xl border border-emerald-300 shadow-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 text-xs">{p.name}</span>
                        <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                          Active Under Care
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500">{p.phone}</p>
                      <button
                        onClick={() => updatePatientQueue(p.id, 'completed')}
                        className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition flex items-center justify-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Discharge Patient</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Discharged */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-slate-700 text-sm">Discharged Today</h4>
                  <span className="text-xs font-bold text-slate-500">
                    {patients.filter(p => p.queueStatus === 'completed').length}
                  </span>
                </div>

                <div className="space-y-3">
                  {patients.filter(p => p.queueStatus === 'completed').map((p) => (
                    <div key={p.id} className="bg-white p-3 rounded-xl border border-slate-200 text-xs">
                      <span className="font-bold text-slate-800">{p.name}</span>
                      <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Session concluded</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeSection === 'charting' && (
          <motion.div
            key="charting"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="glass-panel rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block tracking-wider">Active Patient Chart</span>
                <h3 className="text-xl font-black text-slate-900">{currentPatient.name} ({currentPatient.id})</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Flags: {currentPatient.medicalHistory.join(', ')} • Allergies: {currentPatient.allergies.join(', ') || 'None reported'}
                </p>
              </div>

              <select
                value={currentPatient.id}
                onChange={(e) => setCurrentPatientId(e.target.value)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white"
              >
                {patients.map(p => (
                  <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>
                ))}
              </select>
            </div>

            <InteractiveToothExplorer 
              teethData={currentPatient.teeth}
              onSelectTooth={(tooth) => {
                setSelectedToothForEdit(tooth);
                setNewToothStatus(tooth.status);
                setProcedureTitle(tooth.treatmentName || '');
                setProcedureNotes(tooth.notes || '');
              }}
            />

            {/* Quick Record Edit Panel */}
            {selectedToothForEdit && (
              <div className="glass-dark text-white rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Record Clinical Findings for Tooth #{selectedToothForEdit.id}
                  </h4>
                  <span className="text-xs text-slate-400 font-mono">Patient: {currentPatient.name}</span>
                </div>

                <form onSubmit={handleUpdateTooth} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Status</label>
                    <select
                      value={newToothStatus}
                      onChange={(e) => setNewToothStatus(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                    >
                      <option value="healthy">Healthy & Intact</option>
                      <option value="attention">Observation Advised</option>
                      <option value="treatment">Active Procedure Needed</option>
                      <option value="completed">Restoration Completed</option>
                      <option value="crown">Crown / Prosthesis Fitted</option>
                      <option value="missing">Extracted</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Procedure Title</label>
                    <input
                      type="text"
                      value={procedureTitle}
                      onChange={(e) => setProcedureTitle(e.target.value)}
                      placeholder="e.g. Composite Veneer / RCT Step 1"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Clinical Observation</label>
                    <input
                      type="text"
                      value={procedureNotes}
                      onChange={(e) => setProcedureNotes(e.target.value)}
                      placeholder="e.g. Cavity on disto-occlusal margin"
                      className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white"
                    />
                  </div>

                  <div className="md:col-span-3 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs transition"
                    >
                      Save to Patient Medical Record
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        )}

        {activeSection === 'treatment-builder' && (
          <motion.div
            key="treatment-builder"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900">Multi-Stage Treatment Plan Builder</h3>
              <p className="text-xs text-slate-500 mt-1">
                Structure complex clinical roadmaps with tooth tags, transparent fee breakdowns, and patient consent.
              </p>
            </div>

            <div className="space-y-4">
              {treatmentPlans.map(tp => (
                <div key={tp.id} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Plan #{tp.id}</span>
                      <h4 className="text-base font-extrabold text-slate-900">{tp.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Teeth: {tp.teethInvolved.map(t => `#${t}`).join(', ')} • Total: ₹{tp.totalCost.toLocaleString()}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full self-start">
                      Digital Consent Signed ✓
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
                    {tp.stages.map((st, i) => (
                      <div key={i} className="bg-white p-3.5 rounded-xl border border-slate-200 space-y-1">
                        <span className="text-[10px] font-bold uppercase text-slate-400">Step {i+1}</span>
                        <p className="text-xs font-bold text-slate-900">{st.title}</p>
                        <p className="text-[11px] text-slate-500">{st.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeSection === 'billing' && (
          <motion.div
            key="billing"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-slate-900">Clinic Billing & UPI Receipts</h3>
              <p className="text-xs text-slate-500 mt-1">
                Indian clinic GST-ready invoicing with one-click WhatsApp receipt dispatch.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {appointments.map((apt) => (
                <div key={apt.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{apt.patientName}</span>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-mono">{apt.id}</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{apt.service} • Date: {apt.date}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-sm font-extrabold text-slate-900 block">₹{apt.fee.toLocaleString()}</span>
                      <span className={`text-[10px] font-bold uppercase ${apt.paid ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {apt.paid ? `Paid via ${apt.paymentMode || 'UPI'}` : 'Pending Payment'}
                      </span>
                    </div>

                    <button
                      onClick={() => alert(`Sent WhatsApp GST invoice for ₹${apt.fee} to ${apt.patientPhone}`)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition"
                    >
                      Send WhatsApp Invoice
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeSection === 'ai-assistant' && (
          <motion.div
            key="ai-assistant"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass-dark rounded-3xl p-6 sm:p-8 text-white space-y-6"
          >
            <div>
              <div className="flex items-center gap-2">
                <Bot className="w-6 h-6 text-indigo-400" />
                <h3 className="text-xl font-bold">Dr. Anuradha's AI Practice Copilot</h3>
              </div>
              <p className="text-xs text-slate-300 mt-1">
                Natural language queries for rapid operational decisions and daily case previews.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => handleAiAsk("Which appointments are unconfirmed today?")}
                className="px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-indigo-800 border border-indigo-700/60 text-indigo-200"
              >
                "Which appointments are unconfirmed?"
              </button>
              <button
                onClick={() => handleAiAsk("Show patients due for follow-ups this week")}
                className="px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-indigo-800 border border-indigo-700/60 text-indigo-200"
              >
                "Show patients needing follow-ups"
              </button>
              <button
                onClick={() => handleAiAsk("Which materials or inventory are running low?")}
                className="px-3 py-1.5 rounded-xl bg-indigo-900/60 hover:bg-indigo-800 border border-indigo-700/60 text-indigo-200"
              >
                "Which materials are running low?"
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="Ask about today's schedule, recalls, or materials..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={() => handleAiAsk(aiPrompt)}
                disabled={isAiThinking}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold transition disabled:opacity-50"
              >
                {isAiThinking ? 'Analyzing...' : 'Ask Copilot'}
              </button>
            </div>

            {aiResponse && (
              <div className="p-4 rounded-2xl bg-indigo-950/80 border border-indigo-700/60 space-y-2">
                <span className="text-[10px] font-bold uppercase text-indigo-400 block">AI Practice Copilot Response:</span>
                <p className="text-xs text-slate-100 leading-relaxed">{aiResponse}</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
