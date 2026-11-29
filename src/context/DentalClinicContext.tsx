"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Patient, Appointment, TreatmentPlan, DoctorPersonalTask, DoctorWellnessMetric, ToothData } from '@/types/dental';
import { mockPatients, mockAppointments, mockTreatmentPlans, initialDoctorTasks, initialDoctorWellness } from '@/data/clinicData';

interface DentalClinicContextType {
  // Navigation / View modes
  activePortal: 'public' | 'patient' | 'dentist' | 'doctor-life';
  setActivePortal: (portal: 'public' | 'patient' | 'dentist' | 'doctor-life') => void;
  currentPatientId: string;
  setCurrentPatientId: (id: string) => void;
  
  // Data
  patients: Patient[];
  appointments: Appointment[];
  treatmentPlans: TreatmentPlan[];
  doctorTasks: DoctorPersonalTask[];
  doctorWellness: DoctorWellnessMetric;

  // Actions
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  updatePatientQueue: (patientId: string, status: Patient['queueStatus'], waitTime?: number) => void;
  updateToothStatus: (patientId: string, toothId: number, status: ToothData['status'], treatmentName?: string, notes?: string) => void;
  toggleHabit: (patientId: string, habitKey: 'morningBrushing' | 'nightBrushing' | 'flossing') => void;
  updateComfortPreferences: (patientId: string, preferences: Patient['comfortPreferences']) => void;
  toggleDoctorTask: (taskId: string) => void;
  addDoctorTask: (title: string, category: DoctorPersonalTask['category'], priority: DoctorPersonalTask['priority']) => void;
  updateDoctorWellness: (updates: Partial<DoctorWellnessMetric>) => void;
  
  // Active patient convenience
  currentPatient: Patient;
}

const DentalClinicContext = createContext<DentalClinicContextType | undefined>(undefined);

export function DentalClinicProvider({ children }: { children: React.ReactNode }) {
  const [activePortal, setActivePortal] = useState<'public' | 'patient' | 'dentist' | 'doctor-life'>('public');
  const [currentPatientId, setCurrentPatientId] = useState<string>('P-101');
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [treatmentPlans, setTreatmentPlans] = useState<TreatmentPlan[]>(mockTreatmentPlans);
  const [doctorTasks, setDoctorTasks] = useState<DoctorPersonalTask[]>(initialDoctorTasks);
  const [doctorWellness, setDoctorWellness] = useState<DoctorWellnessMetric>(initialDoctorWellness);

  // Load from Backend API or localStorage
  useEffect(() => {
    try {
      const savedPortal = localStorage.getItem('adc_activePortal');
      if (savedPortal) setActivePortal(savedPortal as any);

      // Async fetch from Express backend
      fetch('http://localhost:5000/api/appointments')
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data) && data.length > 0) {
            setAppointments(data);
          }
        })
        .catch(() => {});

      fetch('http://localhost:5000/api/doctor/tasks')
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data) && data.length > 0) {
            setDoctorTasks(data);
          }
        })
        .catch(() => {});
    } catch {
      // ignore
    }
  }, []);

  const handlePortalSwitch = (portal: 'public' | 'patient' | 'dentist' | 'doctor-life') => {
    setActivePortal(portal);
    try {
      localStorage.setItem('adc_activePortal', portal);
    } catch {}
  };

  const addAppointment = (newApt: Omit<Appointment, 'id'>) => {
    const id = `APT-${Math.floor(100 + Math.random() * 900)}`;
    const fullApt: Appointment = { ...newApt, id };
    setAppointments(prev => [fullApt, ...prev]);

    // Send to Express Backend
    fetch('http://localhost:5000/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(fullApt)
    }).catch(() => {});

    // Check if patient exists, otherwise create
    const existingPatient = patients.find(p => p.phone === newApt.patientPhone);
    if (!existingPatient) {
      const newPatient: Patient = {
        id: `P-${Math.floor(200 + Math.random() * 800)}`,
        name: newApt.patientName,
        age: 28,
        gender: 'Not specified',
        phone: newApt.patientPhone,
        email: 'patient@clinic.com',
        bloodGroup: 'Unknown',
        medicalHistory: [newApt.notes || 'None listed during booking'],
        allergies: [],
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
        queueStatus: 'not-checked-in',
        teeth: { ...patients[0].teeth },
        habits: { morningBrushing: true, nightBrushing: false, flossing: false, streakDays: 1 }
      };
      setPatients(prev => [...prev, newPatient]);
    }
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    fetch(`http://localhost:5000/api/appointments/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    }).catch(() => {});
  };

  const updatePatientQueue = (patientId: string, status: Patient['queueStatus'], waitTime?: number) => {
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        return {
          ...p,
          queueStatus: status,
          estimatedWaitMinutes: waitTime !== undefined ? waitTime : (status === 'waiting' ? 15 : 0)
        };
      }
      return p;
    }));
  };

  const updateToothStatus = (patientId: string, toothId: number, status: ToothData['status'], treatmentName?: string, notes?: string) => {
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        const updatedTeeth = { ...p.teeth };
        const existing = updatedTeeth[toothId] || {
          id: toothId,
          name: `Tooth #${toothId}`,
          quadrant: toothId < 20 ? 'UR' : toothId < 30 ? 'UL' : toothId < 40 ? 'LL' : 'LR',
          status: 'healthy',
          category: 'molar'
        };
        updatedTeeth[toothId] = {
          ...existing,
          status,
          treatmentName: treatmentName !== undefined ? treatmentName : existing.treatmentName,
          notes: notes !== undefined ? notes : existing.notes
        };
        return { ...p, teeth: updatedTeeth };
      }
      return p;
    }));
  };

  const toggleHabit = (patientId: string, habitKey: 'morningBrushing' | 'nightBrushing' | 'flossing') => {
    setPatients(prev => prev.map(p => {
      if (p.id === patientId) {
        const currentVal = p.habits[habitKey];
        const updatedHabits = { ...p.habits, [habitKey]: !currentVal };
        if (!currentVal && (habitKey === 'morningBrushing' || habitKey === 'nightBrushing')) {
          updatedHabits.streakDays = p.habits.streakDays + 1;
        }
        return { ...p, habits: updatedHabits };
      }
      return p;
    }));
  };

  const updateComfortPreferences = (patientId: string, preferences: Patient['comfortPreferences']) => {
    setPatients(prev => prev.map(p => p.id === patientId ? { ...p, comfortPreferences: preferences } : p));
  };

  const toggleDoctorTask = (taskId: string) => {
    setDoctorTasks(prev => {
      const updated = prev.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
      try { localStorage.setItem('adc_doctorTasks', JSON.stringify(updated)); } catch {}
      return updated;
    });
  };

  const addDoctorTask = (title: string, category: DoctorPersonalTask['category'], priority: DoctorPersonalTask['priority']) => {
    const newTask: DoctorPersonalTask = {
      id: `T-${Date.now()}`,
      title,
      category,
      priority,
      completed: false,
      dueTime: 'Today'
    };
    setDoctorTasks(prev => {
      const updated = [newTask, ...prev];
      try { localStorage.setItem('adc_doctorTasks', JSON.stringify(updated)); } catch {}
      return updated;
    });
  };

  const updateDoctorWellness = (updates: Partial<DoctorWellnessMetric>) => {
    setDoctorWellness(prev => ({ ...prev, ...updates }));
  };

  const currentPatient = patients.find(p => p.id === currentPatientId) || patients[0];

  return (
    <DentalClinicContext.Provider
      value={{
        activePortal,
        setActivePortal: handlePortalSwitch,
        currentPatientId,
        setCurrentPatientId,
        patients,
        appointments,
        treatmentPlans,
        doctorTasks,
        doctorWellness,
        addAppointment,
        updateAppointmentStatus,
        updatePatientQueue,
        updateToothStatus,
        toggleHabit,
        updateComfortPreferences,
        toggleDoctorTask,
        addDoctorTask,
        updateDoctorWellness,
        currentPatient
      }}
    >
      {children}
    </DentalClinicContext.Provider>
  );
}

export function useDentalClinic() {
  const context = useContext(DentalClinicContext);
  if (!context) {
    throw new Error('useDentalClinic must be used within a DentalClinicProvider');
  }
  return context;
}
