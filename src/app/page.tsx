"use client";

import React from 'react';
import { DentalClinicProvider, useDentalClinic } from '@/context/DentalClinicContext';
import Header from '@/components/Header';
import PublicWebsiteView from '@/components/PublicWebsiteView';
import PatientPortalView from '@/components/PatientPortalView';
import DentistDashboardView from '@/components/DentistDashboardView';
import DoctorLifeSanctuaryView from '@/components/DoctorLifeSanctuaryView';

function MainAppContent() {
  const { activePortal } = useDentalClinic();

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans">
      <Header />
      <main className="flex-1">
        {activePortal === 'public' && <PublicWebsiteView />}
        {activePortal === 'patient' && <PatientPortalView />}
        {activePortal === 'dentist' && <DentistDashboardView />}
        {activePortal === 'doctor-life' && <DoctorLifeSanctuaryView />}
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <DentalClinicProvider>
      <MainAppContent />
    </DentalClinicProvider>
  );
}
