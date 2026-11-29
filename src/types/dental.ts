export interface ToothData {
  id: number;
  name: string;
  quadrant: string;
  status: 'healthy' | 'attention' | 'treatment' | 'completed' | 'crown' | 'missing';
  treatmentName?: string;
  notes?: string;
  lastChecked?: string;
  cost?: number;
  category: 'incisor' | 'canine' | 'premolar' | 'molar';
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  bloodGroup: string;
  medicalHistory: string[];
  allergies: string[];
  avatar: string;
  queueStatus: 'waiting' | 'with-doctor' | 'completed' | 'not-checked-in';
  queueNumber?: number;
  estimatedWaitMinutes?: number;
  teeth: Record<number, ToothData>;
  habits: {
    morningBrushing: boolean;
    nightBrushing: boolean;
    flossing: boolean;
    streakDays: number;
  };
  comfortPreferences?: {
    fearLevel: 'low' | 'medium' | 'high';
    triggers: string[];
    preferredMusic: string;
    prefersExplanationFirst: boolean;
    requestCalmingBreaks: boolean;
  };
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  date: string;
  time: string;
  service: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  notes?: string;
  fee: number;
  paid: boolean;
  paymentMode?: 'UPI' | 'Card' | 'Cash';
  isWalkIn?: boolean;
}

export interface TreatmentPlan {
  id: string;
  patientId: string;
  title: string;
  teethInvolved: number[];
  stages: {
    title: string;
    description: string;
    status: 'completed' | 'in-progress' | 'upcoming' | 'pending';
    date?: string;
  }[];
  totalCost: number;
  paidAmount: number;
  consentSigned: boolean;
}

export interface DoctorPersonalTask {
  id: string;
  title: string;
  category: 'health' | 'family' | 'cme-research' | 'finance' | 'clinic-ops';
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  dueTime?: string;
}

export interface DoctorWellnessMetric {
  energyLevel: number; // 1-10
  waterIntakeLiters: number;
  casesToday: number;
  stressScore: number; // 1-10
  journalNote: string;
  focusGoal: string;
}
