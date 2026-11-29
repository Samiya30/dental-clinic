import { Patient, Appointment, TreatmentPlan, DoctorPersonalTask, DoctorWellnessMetric, ToothData } from '@/types/dental';

export const initialTeethData: Record<number, ToothData> = {
  18: { id: 18, name: "Upper Right 3rd Molar (Wisdom)", quadrant: "UR", status: "healthy", category: "molar" },
  17: { id: 17, name: "Upper Right 2nd Molar", quadrant: "UR", status: "completed", treatmentName: "Composite Restoration", notes: "Stable margin", category: "molar" },
  16: { id: 16, name: "Upper Right 1st Molar", quadrant: "UR", status: "crown", treatmentName: "Zirconia Crown", notes: "Luted in 2024", category: "molar" },
  15: { id: 15, name: "Upper Right 2nd Premolar", quadrant: "UR", status: "healthy", category: "premolar" },
  14: { id: 14, name: "Upper Right 1st Premolar", quadrant: "UR", status: "attention", notes: "Mild cervical abrasion, sensitivity reported", category: "premolar" },
  13: { id: 13, name: "Upper Right Canine", quadrant: "UR", status: "healthy", category: "canine" },
  12: { id: 12, name: "Upper Right Lateral Incisor", quadrant: "UR", status: "healthy", category: "incisor" },
  11: { id: 11, name: "Upper Right Central Incisor", quadrant: "UR", status: "treatment", treatmentName: "Incisal Veneer recommended", notes: "Minor chip on edge", category: "incisor" },

  21: { id: 21, name: "Upper Left Central Incisor", quadrant: "UL", status: "healthy", category: "incisor" },
  22: { id: 22, name: "Upper Left Lateral Incisor", quadrant: "UL", status: "healthy", category: "incisor" },
  23: { id: 23, name: "Upper Left Canine", quadrant: "UL", status: "healthy", category: "canine" },
  24: { id: 24, name: "Upper Left 1st Premolar", quadrant: "UL", status: "healthy", category: "premolar" },
  25: { id: 25, name: "Upper Left 2nd Premolar", quadrant: "UL", status: "healthy", category: "premolar" },
  26: { id: 26, name: "Upper Left 1st Molar", quadrant: "UL", status: "treatment", treatmentName: "Root Canal Therapy (Step 2)", notes: "Obturation scheduled", category: "molar" },
  27: { id: 27, name: "Upper Left 2nd Molar", quadrant: "UL", status: "healthy", category: "molar" },
  28: { id: 28, name: "Upper Left 3rd Molar", quadrant: "UL", status: "missing", notes: "Extracted 2023", category: "molar" },

  48: { id: 48, name: "Lower Right 3rd Molar", quadrant: "LR", status: "missing", notes: "Surgically removed", category: "molar" },
  47: { id: 47, name: "Lower Right 2nd Molar", quadrant: "LR", status: "healthy", category: "molar" },
  46: { id: 46, name: "Lower Right 1st Molar", quadrant: "LR", status: "completed", treatmentName: "Root Canal + PFM Crown", category: "molar" },
  45: { id: 45, name: "Lower Right 2nd Premolar", quadrant: "LR", status: "healthy", category: "premolar" },
  44: { id: 44, name: "Lower Right 1st Premolar", quadrant: "LR", status: "healthy", category: "premolar" },
  43: { id: 43, name: "Lower Right Canine", quadrant: "LR", status: "healthy", category: "canine" },
  42: { id: 42, name: "Lower Right Lateral Incisor", quadrant: "LR", status: "healthy", category: "incisor" },
  41: { id: 41, name: "Lower Right Central Incisor", quadrant: "LR", status: "healthy", category: "incisor" },

  31: { id: 31, name: "Lower Left Central Incisor", quadrant: "LL", status: "healthy", category: "incisor" },
  32: { id: 32, name: "Lower Left Lateral Incisor", quadrant: "LL", status: "healthy", category: "incisor" },
  33: { id: 33, name: "Lower Left Canine", quadrant: "LL", status: "healthy", category: "canine" },
  34: { id: 34, name: "Lower Left 1st Premolar", quadrant: "LL", status: "healthy", category: "premolar" },
  35: { id: 35, name: "Lower Left 2nd Premolar", quadrant: "LL", status: "healthy", category: "premolar" },
  36: { id: 36, name: "Lower Left 1st Molar", quadrant: "LL", status: "attention", notes: "Pit fissure stain, monitor for caries", category: "molar" },
  37: { id: 37, name: "Lower Left 2nd Molar", quadrant: "LL", status: "healthy", category: "molar" },
  38: { id: 38, name: "Lower Left 3rd Molar", quadrant: "LL", status: "healthy", category: "molar" }
};

export const mockPatients: Patient[] = [
  {
    id: "P-101",
    name: "Rohan Kapoor",
    age: 29,
    gender: "Male",
    phone: "+91 98201 44521",
    email: "rohan.kapoor@example.com",
    bloodGroup: "O+",
    medicalHistory: ["Mild Asthma", "No prior surgeries"],
    allergies: ["Penicillin"],
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    queueStatus: "with-doctor",
    queueNumber: 1,
    estimatedWaitMinutes: 0,
    teeth: initialTeethData,
    habits: {
      morningBrushing: true,
      nightBrushing: true,
      flossing: false,
      streakDays: 14
    },
    comfortPreferences: {
      fearLevel: "medium",
      triggers: ["Drill vibration", "Needle sensation"],
      preferredMusic: "Soft Acoustic / Instrumental",
      prefersExplanationFirst: true,
      requestCalmingBreaks: true
    }
  },
  {
    id: "P-102",
    name: "Ananya Iyer",
    age: 24,
    gender: "Female",
    phone: "+91 98450 12890",
    email: "ananya.iyer@example.com",
    bloodGroup: "B+",
    medicalHistory: ["None"],
    allergies: ["Latex"],
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    queueStatus: "waiting",
    queueNumber: 2,
    estimatedWaitMinutes: 12,
    teeth: initialTeethData,
    habits: {
      morningBrushing: true,
      nightBrushing: true,
      flossing: true,
      streakDays: 28
    },
    comfortPreferences: {
      fearLevel: "low",
      triggers: [],
      preferredMusic: "Nature Sounds",
      prefersExplanationFirst: false,
      requestCalmingBreaks: false
    }
  },
  {
    id: "P-103",
    name: "Vikram Malhotra",
    age: 52,
    gender: "Male",
    phone: "+91 99100 88712",
    email: "vikram.m@example.com",
    bloodGroup: "A+",
    medicalHistory: ["Hypertension (under medication)"],
    allergies: ["None"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    queueStatus: "waiting",
    queueNumber: 3,
    estimatedWaitMinutes: 28,
    teeth: initialTeethData,
    habits: {
      morningBrushing: true,
      nightBrushing: false,
      flossing: false,
      streakDays: 5
    }
  },
  {
    id: "P-104",
    name: "Pooja Verma",
    age: 34,
    gender: "Female",
    phone: "+91 97110 55419",
    email: "pooja.v@example.com",
    bloodGroup: "AB+",
    medicalHistory: ["Pregnancy - 2nd Trimester"],
    allergies: ["Sulfa drugs"],
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    queueStatus: "not-checked-in",
    teeth: initialTeethData,
    habits: {
      morningBrushing: true,
      nightBrushing: true,
      flossing: true,
      streakDays: 45
    }
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: "APT-201",
    patientId: "P-101",
    patientName: "Rohan Kapoor",
    patientPhone: "+91 98201 44521",
    date: "2026-11-29",
    time: "10:30 AM",
    service: "Single-Sitting Root Canal (Tooth 26)",
    status: "confirmed",
    fee: 4500,
    paid: false,
    notes: "Patient prefers numbing gel applied 3 mins prior."
  },
  {
    id: "APT-202",
    patientId: "P-102",
    patientName: "Ananya Iyer",
    patientPhone: "+91 98450 12890",
    date: "2026-11-29",
    time: "11:15 AM",
    service: "Ultrasonic Scaling & Polishing",
    status: "confirmed",
    fee: 1500,
    paid: true,
    paymentMode: "UPI"
  },
  {
    id: "APT-203",
    patientId: "P-103",
    patientName: "Vikram Malhotra",
    patientPhone: "+91 99100 88712",
    date: "2026-11-29",
    time: "12:00 PM",
    service: "Dental Implant Consultation & 3D CBCT Review",
    status: "confirmed",
    fee: 1200,
    paid: false
  },
  {
    id: "APT-204",
    patientId: "P-104",
    patientName: "Pooja Verma",
    patientPhone: "+91 97110 55419",
    date: "2026-11-29",
    time: "02:30 PM",
    service: "Routine Maternity Oral Health Check",
    status: "confirmed",
    fee: 800,
    paid: false
  },
  {
    id: "APT-205",
    patientId: "P-105",
    patientName: "Aarav Sharma (Child)",
    patientPhone: "+91 98112 00392",
    date: "2026-11-29",
    time: "04:00 PM",
    service: "Pediatric Fluoride Varnish & Cavity Shield",
    status: "pending",
    fee: 1000,
    paid: false,
    notes: "First dental visit! Keep clinic toy ready."
  }
];

export const mockTreatmentPlans: TreatmentPlan[] = [
  {
    id: "TP-801",
    patientId: "P-101",
    title: "Molar Restoration & Esthetic Smile Arch",
    teethInvolved: [26, 11, 14],
    totalCost: 18500,
    paidAmount: 5000,
    consentSigned: true,
    stages: [
      {
        title: "Initial Consultation & Digital 3D Scan",
        description: "Full mouth digital impression and intraoral bite assessment.",
        status: "completed",
        date: "Nov 15, 2026"
      },
      {
        title: "Root Canal Therapy (Tooth 26)",
        description: "Bio-mechanical preparation and antibiotic dressing.",
        status: "in-progress",
        date: "Today, Nov 29"
      },
      {
        title: "Zirconia Crown Placement (Tooth 26)",
        description: "Custom shade matched high translucency crown cementing.",
        status: "upcoming",
        date: "Dec 05, 2026"
      },
      {
        title: "Incisal Edge Composite Veneer (Tooth 11)",
        description: "Esthetic edge re-contouring for smile symmetry.",
        status: "pending",
        date: "Dec 12, 2026"
      }
    ]
  }
];

export const initialDoctorTasks: DoctorPersonalTask[] = [
  {
    id: "T-1",
    title: "Morning 15-min Spine & Shoulder Ergonomic Stretch",
    category: "health",
    priority: "high",
    completed: true,
    dueTime: "07:30 AM"
  },
  {
    id: "T-2",
    title: "Read IDA Journal: Advancements in Minimally Invasive Biomimetic Dentistry",
    category: "cme-research",
    priority: "medium",
    completed: false,
    dueTime: "01:30 PM (Lunch)"
  },
  {
    id: "T-3",
    title: "Approve Denture & Crown Lab Work Dispatches for Tomorrow",
    category: "clinic-ops",
    priority: "high",
    completed: false,
    dueTime: "03:00 PM"
  },
  {
    id: "T-4",
    title: "Review Clinic UPI Monthly Receipts & GST Return Prep",
    category: "finance",
    priority: "medium",
    completed: false,
    dueTime: "06:30 PM"
  },
  {
    id: "T-5",
    title: "Family Evening Dinner & Disconnect from Clinic WhatsApp",
    category: "family",
    priority: "high",
    completed: false,
    dueTime: "08:30 PM"
  }
];

export const initialDoctorWellness: DoctorWellnessMetric = {
  energyLevel: 8,
  waterIntakeLiters: 2.2,
  casesToday: 6,
  stressScore: 3,
  journalNote: "Great posture today during the morning crown prep. Remember to take micro-pauses between back-to-back root canal cases.",
  focusGoal: "Mindful clinical excellence + Leaving the clinic strictly by 7:30 PM for family time."
};

export const dentalServices = [
  {
    id: "rct",
    name: "Single-Sitting Root Canal",
    category: "Endodontics",
    duration: "45 mins",
    priceRange: "₹3,500 - ₹5,500",
    description: "Pain-free rotary technology with precision apex locators and digital isolation.",
    badge: "Most Popular",
    iconName: "Zap"
  },
  {
    id: "cosmetic",
    name: "Smile Makeover & Porcelain Veneers",
    category: "Esthetics",
    duration: "60 mins",
    priceRange: "₹8,000 - ₹25,000",
    description: "Custom handcrafted ultra-thin ceramic veneers for radiant, naturally balanced smiles.",
    badge: "Specialty",
    iconName: "Sparkles"
  },
  {
    id: "implants",
    name: "Precision Guided Dental Implants",
    category: "Implantology",
    duration: "45 mins",
    priceRange: "₹22,000 - ₹45,000",
    description: "Lifetime warranty biocompatible titanium & zirconia implants with computer-guided surgical precision.",
    badge: "Permanent Fix",
    iconName: "ShieldCheck"
  },
  {
    id: "aligners",
    name: "Invisible Clear Aligners",
    category: "Orthodontics",
    duration: "30 mins",
    priceRange: "₹45,000 - ₹1,10,000",
    description: "Discrete, comfortable teeth straightening without ugly metal brackets and food restrictions.",
    badge: "Modern Tech",
    iconName: "Smile"
  },
  {
    id: "pediatric",
    name: "Gentle Kids & Pediatric Care",
    category: "Pediatric",
    duration: "30 mins",
    priceRange: "₹800 - ₹2,000",
    description: "Warm, anxiety-free atmosphere with cavity shields, fluoride sealing, and painless habit correction.",
    badge: "Child Friendly",
    iconName: "Heart"
  },
  {
    id: "teeth-cleaning",
    name: "Laser Teeth Whitening & Prophylaxis",
    category: "Preventive",
    duration: "40 mins",
    priceRange: "₹1,500 - ₹7,000",
    description: "Deep ultrasonic scaling, gentle stain buffing, and high-speed cold-light laser whitening up to 6 shades brighter.",
    badge: "Instant Glow",
    iconName: "Sun"
  }
];
