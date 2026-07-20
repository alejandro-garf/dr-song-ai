"use client";

import { useState } from "react";
import { patients, type Patient } from "@/lib/data";
import GlanceCards from "@/components/GlanceCards";
import ScheduleList from "@/components/ScheduleList";
import PatientDetail from "@/components/PatientDetail";

export default function TodayPage() {
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  return (
    <div>
      <div className="mb-5">
        <h1 className="font-display font-bold text-[28px] tracking-tight text-ios-label">
          Today at a glance
        </h1>
        <p className="text-ios-tertiary text-[15px] mt-1">
          {patients.length} appointments · select a patient to see everything in
          one place
        </p>
      </div>

      <GlanceCards />

      <div className="grid grid-cols-[minmax(0,1fr)_420px] gap-5 items-start">
        <ScheduleList
          onSelectPatient={setSelectedPatient}
          selectedPatientId={selectedPatient?.id || null}
        />
        <PatientDetail patient={selectedPatient} />
      </div>
    </div>
  );
}
