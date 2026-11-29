"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Heart, Zap } from 'lucide-react';

export default function Floating3DTooth() {
  const [isSparkling, setIsSparkling] = useState(false);
  const [badgeText, setBadgeText] = useState("100% Enamel Shield Active");

  const handleToothTap = () => {
    setIsSparkling(true);
    const messages = [
      "✨ Sparkle Shine: Enamel Protected!",
      "🦷 100% Biomimetic Precision!",
      "🌿 Anxiety-Free Comfort Mode!",
      "💎 Zero Pain Protocol!"
    ];
    setBadgeText(messages[Math.floor(Math.random() * messages.length)]);
    setTimeout(() => setIsSparkling(false), 1200);
  };

  return (
    <div className="relative flex flex-col items-center justify-center select-none py-4">
      {/* Dynamic Floating Badge */}
      <motion.div
        key={badgeText}
        initial={{ opacity: 0, y: -6, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="mb-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-teal-200/80 shadow-md text-[11px] font-bold text-teal-800 flex items-center gap-1.5"
      >
        <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-spin" />
        <span>{badgeText}</span>
      </motion.div>

      {/* Main Floating 3D Tooth Character */}
      <motion.div
        animate={{
          y: [-8, 8, -8],
          rotate: [-1.5, 1.5, -1.5],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.08, rotate: [0, -5, 5, 0] }}
        whileTap={{ scale: 0.95 }}
        onClick={handleToothTap}
        className="relative cursor-pointer group"
        title="Tap to make the tooth sparkle!"
      >
        {/* Ambient Glow Aura Behind Tooth */}
        <div className="absolute inset-0 bg-gradient-to-tr from-teal-300/40 via-sky-300/30 to-purple-300/30 rounded-full blur-2xl group-hover:scale-125 transition duration-500 -z-10" />

        {/* 3D Stylized Glossy Tooth SVG */}
        <svg
          viewBox="0 0 200 240"
          className="w-40 sm:w-48 h-48 sm:h-56 drop-shadow-2xl transition-transform"
        >
          <defs>
            {/* Glossy Porcelain Gradient */}
            <linearGradient id="toothGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#f8fafc" />
              <stop offset="85%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>

            {/* Specular Highlight Gradient */}
            <linearGradient id="highlightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>

            {/* Soft Shadow */}
            <radialGradient id="occlusalShadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Tooth Occlusal Crown & Two Anatomical Roots */}
          <path
            d="M 50,45 
               C 30,55 20,80 20,110 
               C 20,145 35,170 50,210 
               C 56,225 70,225 76,205 
               C 85,175 92,150 100,150 
               C 108,150 115,175 124,205 
               C 130,225 144,225 150,210 
               C 165,170 180,145 180,110 
               C 180,80 170,55 150,45 
               C 132,36 118,48 100,48 
               C 82,48 68,36 50,45 Z"
            fill="url(#toothGradient)"
            stroke="#bae6fd"
            strokeWidth="2.5"
          />

          {/* 3D Occlusal Fissures & Depth Groove */}
          <path
            d="M 68,52 Q 100,68 132,52"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M 100,62 L 100,95"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.5"
          />

          {/* Glossy Curved Light Highlight (Glass reflection) */}
          <path
            d="M 38,70 C 35,90 42,125 48,145"
            fill="none"
            stroke="url(#highlightGrad)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <circle cx="48" cy="65" r="4" fill="#ffffff" opacity="0.9" />

          {/* Friendly Minimalist Doctor Smile */}
          <path
            d="M 85,115 Q 100,128 115,115"
            fill="none"
            stroke="#0284c7"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Joyful Eyes */}
          <ellipse cx="78" cy="98" rx="4" ry="6" fill="#0369a1" />
          <ellipse cx="122" cy="98" rx="4" ry="6" fill="#0369a1" />
          <circle cx="76.5" cy="96" r="1.5" fill="#ffffff" />
          <circle cx="120.5" cy="96" r="1.5" fill="#ffffff" />

          {/* Rosy Peach Cheeks */}
          <ellipse cx="68" cy="108" rx="6" ry="4" fill="#fda4af" opacity="0.75" />
          <ellipse cx="132" cy="108" rx="6" ry="4" fill="#fda4af" opacity="0.75" />

          {/* Little Golden Royal Hygiene Crown */}
          <path
            d="M 82,38 L 86,22 L 94,30 L 100,18 L 106,30 L 114,22 L 118,38 Z"
            fill="#f59e0b"
            stroke="#d97706"
            strokeWidth="1.5"
          />
          <circle cx="100" cy="20" r="2" fill="#ef4444" />
          <circle cx="86" cy="24" r="1.5" fill="#3b82f6" />
          <circle cx="114" cy="24" r="1.5" fill="#10b981" />
        </svg>

        {/* Orbiting Sparkle Star 1 */}
        <motion.div
          animate={{
            scale: [0.8, 1.3, 0.8],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-1 -right-1 text-amber-400 drop-shadow-md"
        >
          <Sparkles className="w-6 h-6 fill-amber-300" />
        </motion.div>

        {/* Orbiting Sparkle Star 2 */}
        <motion.div
          animate={{
            scale: [1.2, 0.7, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          className="absolute bottom-8 -left-3 text-teal-500 drop-shadow-md"
        >
          <Sparkles className="w-5 h-5 fill-teal-300" />
        </motion.div>

        {/* Extra Burst on Tap */}
        {isSparkling && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="w-24 h-24 rounded-full border-4 border-amber-400" />
          </motion.div>
        )}
      </motion.div>

      <span className="text-[11px] text-slate-400 font-medium mt-1">
        Tap the 3D Tooth to trigger enamel sparkle! ✨
      </span>
    </div>
  );
}
