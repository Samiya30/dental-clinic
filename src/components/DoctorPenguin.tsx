"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Volume2, 
  VolumeX, 
  MessageCircle, 
  Heart, 
  Smile, 
  AlertCircle, 
  Coffee, 
  Zap, 
  Droplets,
  Clock,
  CheckCircle2,
  BellRing
} from 'lucide-react';
import { useDentalClinic } from '@/context/DentalClinicContext';

type PenguinMood = 'cheerful' | 'caring' | 'strict-coach' | 'sleepy' | 'zen';

export default function DoctorPenguin() {
  const { doctorTasks, doctorWellness } = useDentalClinic();

  const [mood, setMood] = useState<PenguinMood>('caring');
  const [speechText, setSpeechText] = useState<string>("Squeak! Hello Dr. Anuradha! I'm Dr. Penny the Penguin. Tap me or poke my belly!");
  const [isWaddling, setIsWaddling] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [customTalkInput, setCustomTalkInput] = useState('');
  const [showReminderMenu, setShowReminderMenu] = useState(false);

  // Incomplete tasks calculation
  const pendingTasks = doctorTasks.filter(t => !t.completed);

  // Synthesize voice if sound is on
  const speakVoice = (text: string) => {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1.6; // High pitch like talking tom / penguin
      utterance.rate = 1.1;
      // pick female or expressive voice if available
      const voices = window.speechSynthesis.getVoices();
      const gentleVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Zira') || v.lang.includes('en'));
      if (gentleVoice) utterance.voice = gentleVoice;
      window.speechSynthesis.speak(utterance);
    } catch {}
  };

  const setPenguinSpeech = (text: string) => {
    setSpeechText(text);
    setIsWaddling(true);
    speakVoice(text);
    setTimeout(() => setIsWaddling(false), 2000);
  };

  // Automated smart reminders on mood switch or mount
  useEffect(() => {
    switch (mood) {
      case 'caring':
        if (doctorWellness.waterIntakeLiters < 2.5) {
          setPenguinSpeech("Dr. Anuradha, you've only had " + doctorWellness.waterIntakeLiters + "L water today! Have a warm sip before your next patient!");
        } else {
          setPenguinSpeech("You're doing great, Dr. Anuradha! Spine straight, shoulders relaxed. I'm keeping watch over your sanctuary!");
        }
        break;
      case 'strict-coach':
        if (pendingTasks.length > 0) {
          setPenguinSpeech("Attention Doctor! You still have " + pendingTasks.length + " pending items, including: '" + pendingTasks[0].title + "'. No procrastination!");
        } else {
          setPenguinSpeech("All tasks cleared! Exceptional discipline, Dr. Anuradha! You get a fish badge! 🐟");
        }
        break;
      case 'sleepy':
        setPenguinSpeech("*Yawn* It's almost 7:30 PM! Close clinic WhatsApp! Family dinner and comfy pajamas are waiting!");
        break;
      case 'zen':
        setPenguinSpeech("Inhale through the nose... exhale dental stress... Breathe gently with me, Doctor. 🧘‍♀️");
        break;
      case 'cheerful':
      default:
        setPenguinSpeech("Waddle waddle! You're the best dentist in town! Let's bring radiant smiles to the world today!");
        break;
    }
  }, [mood]);

  // Poke interactions
  const handlePokePenguin = (area: 'belly' | 'head' | 'beak' | 'feet') => {
    setIsWaddling(true);
    let reply = "";
    if (area === 'belly') {
      reply = "Hehehe! That tickles! Watch my dental scrubs!";
    } else if (area === 'head') {
      reply = "A gentle head pat! Dr. Anuradha, don't forget your ergonomic loupes angle!";
    } else if (area === 'beak') {
      reply = "Squeak squeak! Squeaky clean teeth only!";
    } else {
      reply = "Waddle dance time! 15-second stretch break!";
    }
    setPenguinSpeech(reply);
  };

  // Talking Tom repeat feature
  const handleMakeTomSpeak = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTalkInput.trim()) return;
    const textToRepeat = customTalkInput.trim();
    setPenguinSpeech(`Dr. Anuradha says: "${textToRepeat}"! Squeak!`);
    setCustomTalkInput('');
  };

  // Reminder lookup
  const triggerForgetReminder = () => {
    if (pendingTasks.length === 0) {
      setPenguinSpeech("Hooray! You haven't forgotten anything today! Everything on your personal and clinic checklist is done!");
    } else {
      const taskNames = pendingTasks.map(t => `"${t.title}"`).join(', ');
      setPenguinSpeech(`Doctor! You might be forgetting: ${taskNames}. Let's check them off one by one!`);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-purple-200/80 shadow-xl relative overflow-hidden">
      {/* Background soft playful glow */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-purple-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-teal-300/30 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold shadow-md shadow-purple-500/25">
            🐧
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-slate-900">Dr. Penny the Sanctuary Penguin</h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                Talking Companion
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Interactive mascot to keep Dr. Anuradha energized, laughing, and on track with self-care.
            </p>
          </div>
        </div>

        {/* Voice audio toggle */}
        <button
          onClick={() => {
            setSoundEnabled(!soundEnabled);
            if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
          }}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 self-start ${
            soundEnabled ? 'bg-purple-100 text-purple-900 border border-purple-200' : 'bg-slate-100 text-slate-500'
          }`}
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-purple-600" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{soundEnabled ? 'Talking Voice: ON' : 'Talking Voice: MUTED'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
        {/* Left Column: Interactive Animated SVG Penguin Character (Talking Tom Style) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative">
            {/* Speech bubble */}
            <motion.div
              key={speechText}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="relative mb-3 bg-white px-4 py-2.5 rounded-2xl shadow-md border border-purple-100 text-xs font-semibold text-slate-800 max-w-xs text-center"
            >
              <span>{speechText}</span>
              {/* Triangle speech pointer */}
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45 border-r border-b border-purple-100" />
            </motion.div>

            {/* Penguin SVG Character */}
            <motion.div
              animate={isWaddling ? {
                rotate: [-8, 8, -6, 6, 0],
                y: [0, -10, 0, -8, 0],
                transition: { duration: 0.8, repeat: 2 }
              } : {
                y: [0, -3, 0],
                transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
              }}
              className="relative cursor-pointer select-none group"
            >
              <svg 
                viewBox="0 0 200 240" 
                className="w-48 h-56 drop-shadow-2xl"
              >
                {/* Small Stethoscope around neck */}
                <path d="M 65,95 Q 100,140 135,95" fill="none" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" />
                <circle cx="100" cy="132" r="7" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />

                {/* Head click trigger */}
                <rect x="60" y="30" width="80" height="50" fill="transparent" onClick={() => handlePokePenguin('head')} />

                {/* Main Body (Black plumage) */}
                <ellipse cx="100" cy="130" rx="65" ry="80" fill="#1e293b" />

                {/* White Belly (Tap for tickle) */}
                <ellipse 
                  cx="100" 
                  cy="145" 
                  rx="45" 
                  ry="60" 
                  fill="#ffffff" 
                  className="hover:fill-sky-50 transition cursor-pointer"
                  onClick={() => handlePokePenguin('belly')}
                />

                {/* Head */}
                <circle cx="100" cy="65" r="45" fill="#1e293b" />
                <ellipse cx="100" cy="72" rx="36" ry="32" fill="#ffffff" />

                {/* Eyes - Dynamic by mood */}
                {mood === 'sleepy' ? (
                  <>
                    <path d="M 80,68 Q 90,62 100,68" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
                    <path d="M 100,68 Q 110,62 120,68" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <ellipse cx="86" cy="68" rx="7" ry="10" fill="#0f172a" />
                    <ellipse cx="114" cy="68" rx="7" ry="10" fill="#0f172a" />
                    {/* Sparkle highlights */}
                    <circle cx="84" cy="65" r="2.5" fill="#ffffff" />
                    <circle cx="112" cy="65" r="2.5" fill="#ffffff" />
                  </>
                )}

                {/* Blushing cheeks */}
                <ellipse cx="76" cy="78" rx="6" ry="4" fill="#fda4af" opacity="0.8" />
                <ellipse cx="124" cy="78" rx="6" ry="4" fill="#fda4af" opacity="0.8" />

                {/* Doctor Surgeon Head Mirror / Cap */}
                <circle cx="100" cy="28" r="9" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" />
                <circle cx="100" cy="28" r="3" fill="#38bdf8" />
                <path d="M 78,35 Q 100,28 122,35" stroke="#94a3b8" strokeWidth="3" fill="none" />

                {/* Beak (Poke for speech) */}
                <polygon 
                  points="92,76 108,76 100,90" 
                  fill="#f59e0b" 
                  stroke="#d97706" 
                  strokeWidth="1.5"
                  className="hover:scale-110 transition origin-center cursor-pointer"
                  onClick={() => handlePokePenguin('beak')}
                />

                {/* Flippers */}
                <ellipse cx="38" cy="130" rx="12" ry="38" fill="#1e293b" transform="rotate(22 38 130)" />
                <ellipse cx="162" cy="130" rx="12" ry="38" fill="#1e293b" transform="rotate(-22 162 130)" />

                {/* Feet (Orange flippers) */}
                <ellipse cx="80" cy="210" rx="16" ry="8" fill="#f59e0b" onClick={() => handlePokePenguin('feet')} />
                <ellipse cx="120" cy="210" rx="16" ry="8" fill="#f59e0b" onClick={() => handlePokePenguin('feet')} />
              </svg>
            </motion.div>
          </div>

          <p className="text-[11px] text-slate-400 mt-2">
            💡 Tap Penny's belly to tickle, or tap his head mirror to trigger helpful advice!
          </p>
        </div>

        {/* Right Column: Mood Switcher & "What Am I Forgetting?" Hub */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Mood Switcher */}
          <div>
            <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block mb-2">
              Select Dr. Penny's Attitude:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <button
                onClick={() => setMood('caring')}
                className={`p-2.5 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                  mood === 'caring' ? 'bg-teal-50 border-teal-300 text-teal-900 shadow-xs' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>🤗</span>
                <span>Caring</span>
              </button>

              <button
                onClick={() => setMood('strict-coach')}
                className={`p-2.5 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                  mood === 'strict-coach' ? 'bg-rose-50 border-rose-300 text-rose-900 shadow-xs' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>⚡</span>
                <span>Strict Coach</span>
              </button>

              <button
                onClick={() => setMood('cheerful')}
                className={`p-2.5 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                  mood === 'cheerful' ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-xs' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>🎉</span>
                <span>Cheerful</span>
              </button>

              <button
                onClick={() => setMood('zen')}
                className={`p-2.5 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                  mood === 'zen' ? 'bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xs' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>🧘‍♀️</span>
                <span>Zen Calm</span>
              </button>

              <button
                onClick={() => setMood('sleepy')}
                className={`p-2.5 rounded-2xl border text-xs font-bold transition flex flex-col items-center gap-1 ${
                  mood === 'sleepy' ? 'bg-purple-50 border-purple-300 text-purple-900 shadow-xs' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>🌙</span>
                <span>Bedtime Cutoff</span>
              </button>
            </div>
          </div>

          {/* 2. "What Am I Forgetting?" Big Attention Button */}
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50/60 p-4 rounded-2xl border border-purple-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-purple-950">
                <BellRing className="w-4 h-4 text-purple-700 animate-bounce" />
                <span>Memory Assistant: "Penny, what am I forgetting?"</span>
              </div>
              <p className="text-[11px] text-purple-800 mt-0.5">
                {pendingTasks.length > 0 
                  ? `You have ${pendingTasks.length} pending items for today.` 
                  : "All daily personal and clinic tasks are completed!"}
              </p>
            </div>

            <button
              onClick={triggerForgetReminder}
              className="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold shadow-md shadow-purple-700/20 transition transform active:scale-95 whitespace-nowrap self-start sm:self-auto"
            >
              Ask Penny →
            </button>
          </div>

          {/* 3. Talking Tom Custom Speech Input */}
          <form onSubmit={handleMakeTomSpeak} className="space-y-1.5">
            <label className="block text-[11px] font-bold text-slate-600">
              🗣️ Teach Penny to Say Something (Talking Tom Style):
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={customTalkInput}
                onChange={(e) => setCustomTalkInput(e.target.value)}
                placeholder="Type anything (e.g. 'Dr. Anuradha, you are a rockstar surgeon!')..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition"
              >
                Make Penny Speak
              </button>
            </div>
          </form>

          {/* Quick preset phrases */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase self-center mr-1">Quick Pokes:</span>
            <button
              onClick={() => setPenguinSpeech("Remember to stretch your neck and shoulder blades before the 11:15 AM root canal session!")}
              className="text-[11px] px-2.5 py-1 bg-white hover:bg-purple-50 border border-slate-200 rounded-lg text-slate-700 transition"
            >
              🧘 Neck Stretch Alert
            </button>
            <button
              onClick={() => setPenguinSpeech("Time for 300ml of fresh warm water! Stay hydrated, Dr. Anuradha!")}
              className="text-[11px] px-2.5 py-1 bg-white hover:bg-purple-50 border border-slate-200 rounded-lg text-slate-700 transition"
            >
              💧 Hydration Check
            </button>
            <button
              onClick={() => setPenguinSpeech("Strict rule: Clinic WhatsApp goes on mute at 07:30 PM! Family time is sacred!")}
              className="text-[11px] px-2.5 py-1 bg-white hover:bg-purple-50 border border-slate-200 rounded-lg text-slate-700 transition"
            >
              ⏰ 7:30 PM Family Alarm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
