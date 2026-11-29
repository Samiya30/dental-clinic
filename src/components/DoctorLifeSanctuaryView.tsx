"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useDentalClinic } from '@/context/DentalClinicContext';
import { 
  Sparkles, 
  CheckCircle2, 
  Plus, 
  BookOpen, 
  BatteryCharging, 
  Droplets, 
  SunMedium, 
  Target, 
  Lock, 
  Heart 
} from 'lucide-react';
import { DoctorPersonalTask } from '@/types/dental';
import DoctorPenguin from '@/components/DoctorPenguin';

export default function DoctorLifeSanctuaryView() {
  const { doctorTasks, doctorWellness, toggleDoctorTask, addDoctorTask } = useDentalClinic();

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<DoctorPersonalTask['category']>('health');
  const [newTaskPriority, setNewTaskPriority] = useState<DoctorPersonalTask['priority']>('medium');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle) return;
    addDoctorTask(newTaskTitle, newTaskCategory, newTaskPriority);
    setNewTaskTitle('');
  };

  const completedCount = doctorTasks.filter(t => t.completed).length;
  const progressPercent = Math.round((completedCount / (doctorTasks.length || 1)) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Sanctuary Executive Banner */}
      <div className="glass-dark rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-purple-300 text-purple-950 font-black text-xs uppercase tracking-wider rounded-lg flex items-center gap-1.5">
                <Lock className="w-3 h-3" />
                Dr. Anuradha's Personal Sanctuary
              </span>
              <span className="text-xs text-purple-200">Work-Life Harmony</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black mt-2 tracking-tight">
              Clinical Excellence & Personal Well-Being
            </h1>
            <p className="text-xs sm:text-sm text-purple-200 mt-1 max-w-xl">
              "Great clinical outcomes come from an inspired, well-rested surgeon." Keep your posture protected, study research, and protect family boundaries.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-center md:text-right">
            <span className="text-[10px] font-bold uppercase text-purple-200 block tracking-wider">Harmony Index</span>
            <div className="text-2xl font-black text-white mt-0.5 flex items-center justify-center md:justify-end gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>88 / 100</span>
            </div>
            <span className="text-[10px] text-emerald-300 font-semibold block mt-1">Excellent Ergonomic Pacing</span>
          </div>
        </div>
      </div>

      {/* Wellness & Ergonomics Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Hydration */}
        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <Droplets className="w-4 h-4 text-sky-500" /> Hydration
            </span>
            <span className="text-sky-700 font-black">{doctorWellness.waterIntakeLiters} L</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-sky-500 h-full rounded-full transition-all" 
              style={{ width: `${Math.min((doctorWellness.waterIntakeLiters / 3.0) * 100, 100)}%` }} 
            />
          </div>
          <p className="text-[11px] text-slate-400">Target: 3.0 L during surgeries</p>
        </div>

        {/* Energy & Spine Ergonomics */}
        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <BatteryCharging className="w-4 h-4 text-emerald-500" /> Posture Score
            </span>
            <span className="text-emerald-700 font-black">{doctorWellness.energyLevel} / 10</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-emerald-500 h-full rounded-full transition-all" 
              style={{ width: `${doctorWellness.energyLevel * 10}%` }} 
            />
          </div>
          <p className="text-[11px] text-slate-400">Ergonomic loupes angle steady</p>
        </div>

        {/* Workload */}
        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <Target className="w-4 h-4 text-purple-500" /> Case Load
            </span>
            <span className="text-purple-700 font-black">{doctorWellness.casesToday} Cases Today</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-purple-500 h-full rounded-full" style={{ width: '60%' }} />
          </div>
          <p className="text-[11px] text-slate-400">Optimal cap: 8 delicate cases/day</p>
        </div>

        {/* Evening Boundary */}
        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500">
            <span className="flex items-center gap-1.5">
              <SunMedium className="w-4 h-4 text-amber-500" /> Family Cutoff
            </span>
            <span className="text-amber-700 font-black">07:30 PM</span>
          </div>
          <p className="text-xs text-slate-700 font-bold mt-1">
            Clinic WhatsApp disconnects at 7:30 PM for family time.
          </p>
        </div>
      </div>

      {/* Interactive Doctor Penguin Talking Companion */}
      <DoctorPenguin />

      {/* Main Grid: Agenda & Research */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Dr. Anuradha's Personal & Clinic Agenda</h3>
              <p className="text-xs text-slate-500">
                {completedCount} of {doctorTasks.length} goals achieved ({progressPercent}%)
              </p>
            </div>
            <div className="w-24 bg-slate-100 h-2 rounded-full overflow-hidden self-start sm:self-center">
              <div className="bg-purple-600 h-full transition-all" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          {/* Quick Add Form */}
          <form onSubmit={handleCreateTask} className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-3">
            <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5 text-purple-600" />
              <span>Add Goal or Habit</span>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="e.g. 20-min neck stretch, Read journal on Aligner mechanics..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value as any)}
                className="px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white text-slate-700"
              >
                <option value="health">Health & Stretch</option>
                <option value="family">Family & Personal</option>
                <option value="cme-research">CME / Dental Research</option>
                <option value="finance">Finance / GST</option>
                <option value="clinic-ops">Clinic Operations</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs transition"
              >
                Add
              </button>
            </div>
          </form>

          {/* Task list */}
          <div className="divide-y divide-slate-100">
            {doctorTasks.map((t) => (
              <div 
                key={t.id} 
                onClick={() => toggleDoctorTask(t.id)}
                className={`py-3 flex items-center justify-between gap-3 cursor-pointer group transition ${
                  t.completed ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-lg border flex items-center justify-center transition ${
                    t.completed ? 'bg-purple-700 border-purple-700 text-white' : 'border-slate-300 group-hover:border-purple-400'
                  }`}>
                    {t.completed && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>

                  <div>
                    <span className={`text-xs font-bold block ${t.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {t.title}
                    </span>
                    <span className="text-[10px] text-slate-400 capitalize">
                      {t.category.replace('-', ' ')} • Due: {t.dueTime || 'Today'}
                    </span>
                  </div>
                </div>

                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md ${
                  t.priority === 'high' ? 'bg-rose-50 text-rose-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {t.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: CME Research & Reflection */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-600" />
                CME Research Focus (November 2026)
              </h3>
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md">
                12 Credits
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-800 block">Biomimetic Ceramic Veneer Adhesive Protocols</span>
                <p className="text-slate-500 text-[11px] mt-0.5">International Journal of Esthetic Dentistry (2026)</p>
                <span className="text-[10px] text-emerald-600 font-bold block mt-1">Status: Completed Review</span>
              </div>

              <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-800 block">Bioceramic Root Canal Sealers vs Resin-Based</span>
                <p className="text-slate-500 text-[11px] mt-0.5">IDA National Endodontic Symposium (45 min recording)</p>
                <span className="text-[10px] text-sky-600 font-bold block mt-1">Status: 60% Watched</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50/80 to-orange-50/60 rounded-3xl p-6 border border-amber-200/80 space-y-3">
            <h3 className="text-sm font-bold text-amber-950 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Dr. Anuradha's Clinical Intent
            </h3>
            <p className="text-xs text-amber-950 italic leading-relaxed bg-white/80 p-3.5 rounded-xl border border-amber-200/60">
              "{doctorWellness.journalNote}"
            </p>
            <div className="pt-1">
              <span className="text-[10px] uppercase font-bold text-amber-800 block">Cardinal Goal for Today:</span>
              <p className="text-xs font-bold text-slate-800 mt-0.5">{doctorWellness.focusGoal}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
