"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ToothData } from '@/types/dental';
import { Sparkles, Info, ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';

interface ToothExplorerProps {
  teethData: Record<number, ToothData>;
  onSelectTooth?: (tooth: ToothData) => void;
  interactive?: boolean;
}

export default function InteractiveToothExplorer({ teethData, onSelectTooth, interactive = true }: ToothExplorerProps) {
  const [selectedToothId, setSelectedToothId] = useState<number>(26);
  const [activeArch, setActiveArch] = useState<'upper' | 'lower'>('upper');

  // Upper arch teeth: 18..11 (UR) and 21..28 (UL)
  const upperTeeth = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
  // Lower arch teeth: 48..41 (LR) and 31..38 (LL)
  const lowerTeeth = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

  const currentTooth = teethData[selectedToothId] || {
    id: selectedToothId,
    name: `Tooth #${selectedToothId}`,
    quadrant: 'UR',
    status: 'healthy',
    category: 'molar'
  };

  const getStatusColor = (status: ToothData['status']) => {
    switch (status) {
      case 'healthy':
        return 'bg-emerald-500/10 text-emerald-700 border-emerald-300/80 hover:bg-emerald-500/20';
      case 'attention':
        return 'bg-amber-500/15 text-amber-800 border-amber-300 hover:bg-amber-500/25';
      case 'treatment':
        return 'bg-rose-500/15 text-rose-700 border-rose-300 hover:bg-rose-500/25';
      case 'completed':
        return 'bg-sky-500/15 text-sky-700 border-sky-300 hover:bg-sky-500/25';
      case 'crown':
        return 'bg-purple-500/15 text-purple-700 border-purple-300 hover:bg-purple-500/25';
      case 'missing':
        return 'bg-slate-200/50 text-slate-400 border-slate-300 border-dashed';
      default:
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  const getStatusBadge = (status: ToothData['status']) => {
    switch (status) {
      case 'healthy':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5"/> Healthy & Intact</span>;
      case 'attention':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-50 text-amber-800 border border-amber-200 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5"/> Observation Advised</span>;
      case 'treatment':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-rose-50 text-rose-800 border border-rose-200 flex items-center gap-1.5"><ShieldAlert className="w-3.5 h-3.5"/> Active Treatment</span>;
      case 'completed':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-sky-50 text-sky-800 border border-sky-200 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5"/> Restored</span>;
      case 'crown':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-50 text-purple-800 border border-purple-200 flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5"/> Crown Prosthesis</span>;
      case 'missing':
        return <span className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-600 border border-slate-200">Extracted</span>;
    }
  };

  const handleToothClick = (id: number) => {
    if (!interactive) return;
    setSelectedToothId(id);
    if (onSelectTooth && teethData[id]) {
      onSelectTooth(teethData[id]);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/50">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-teal-50 border border-teal-200/60 text-teal-700">
              <Sparkles className="w-4 h-4" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Anatomical Dental Arch & Tooth Map</h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tap or hover individual teeth to view clinical history, diagnostic notes, and Dr. Anuradha's care plans.
          </p>
        </div>

        {/* Arch Switcher */}
        <div className="flex items-center p-1 bg-slate-100/90 rounded-2xl border border-slate-200/80">
          <button
            onClick={() => setActiveArch('upper')}
            className={`px-4 py-1.5 text-xs font-bold rounded-xl transition ${
              activeArch === 'upper' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Maxillary (Upper)
          </button>
          <button
            onClick={() => setActiveArch('lower')}
            className={`px-4 py-1.5 text-xs font-bold rounded-xl transition ${
              activeArch === 'lower' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Mandibular (Lower)
          </button>
        </div>
      </div>

      {/* Arch Grid */}
      <div className="relative py-4">
        <div className="flex items-center justify-center gap-1 sm:gap-2 overflow-x-auto py-4 px-2">
          {(activeArch === 'upper' ? upperTeeth : lowerTeeth).map((tId) => {
            const tooth = teethData[tId];
            const isSelected = tId === selectedToothId;
            const status = tooth?.status || 'healthy';

            return (
              <motion.button
                key={tId}
                whileHover={{ y: -4, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleToothClick(tId)}
                className={`relative flex flex-col items-center justify-between w-9 sm:w-11 h-20 sm:h-24 p-1.5 rounded-2xl border transition-all ${
                  isSelected
                    ? 'ring-2 ring-teal-500 shadow-lg shadow-teal-500/20 bg-teal-50/80 scale-105 z-10'
                    : ''
                } ${getStatusColor(status)}`}
              >
                {/* Anatomical contour SVG */}
                <div className="w-6 h-7 sm:w-7 sm:h-8 flex items-center justify-center drop-shadow-xs">
                  <svg viewBox="0 0 32 36" fill="currentColor" className="w-full h-full opacity-90">
                    <path d="M16 2 C9 2, 4 7, 4 14 C4 20, 6 24, 8 32 C10 34, 13 34, 14 30 C15 27, 15 24, 16 24 C17 24, 17 27, 18 30 C19 34, 22 34, 24 32 C26 24, 28 20, 28 14 C28 7, 23 2, 16 2 Z" />
                  </svg>
                </div>

                <span className="text-[10px] font-mono font-bold tracking-tight">
                  #{tId}
                </span>

                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
              </motion.button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-4 border-t border-slate-100 text-xs">
          <span className="flex items-center gap-1.5 text-slate-600 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Healthy
          </span>
          <span className="flex items-center gap-1.5 text-slate-600 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Observation
          </span>
          <span className="flex items-center gap-1.5 text-slate-600 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" /> Active Care
          </span>
          <span className="flex items-center gap-1.5 text-slate-600 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Restored
          </span>
          <span className="flex items-center gap-1.5 text-slate-600 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Crown
          </span>
          <span className="flex items-center gap-1.5 text-slate-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full border border-dashed border-slate-400" /> Extracted
          </span>
        </div>
      </div>

      {/* Selected Tooth Detail Glass Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTooth.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="bg-white/90 rounded-2xl p-6 border border-slate-200/80 shadow-md"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-50 to-sky-50 border border-teal-200 flex flex-col items-center justify-center text-teal-800 font-black shadow-inner">
                <span className="text-[10px] uppercase font-bold text-teal-600/70">FDI</span>
                <span className="text-xl font-mono leading-none">#{currentTooth.id}</span>
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h4 className="text-base font-bold text-slate-900">{currentTooth.name}</h4>
                  {getStatusBadge(currentTooth.status)}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Quadrant: <span className="font-semibold text-slate-700">{currentTooth.quadrant}</span> • Anatomical Type: <span className="capitalize font-semibold text-slate-700">{currentTooth.category}</span>
                </p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Treating Surgeon</span>
              <span className="text-xs font-bold text-teal-700">Dr. Anuradha Sharma</span>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/60">
              <div className="text-slate-500 font-bold mb-1 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-teal-600" /> Clinical Procedure / Active Intervention
              </div>
              <p className="font-semibold text-slate-800">
                {currentTooth.treatmentName || 'No restorative intervention required. Structure intact.'}
              </p>
            </div>

            <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200/60">
              <div className="text-slate-500 font-bold mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Clinical Maintenance Guidance
              </div>
              <p className="text-slate-600">
                {currentTooth.notes || 'Normal twice-daily brushing and routine annual hygiene evaluation.'}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
