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
        <h1 className="font-display font-bold text-[25px] tracking-tight">
          Today at a glance
        </h1>
        <p className="text-faint text-[13.5px] mt-1">
          {patients.length} appointments · select a patient to see everything in
          one place
        </p>
      </div>

      <GlanceCards />

      <div className="grid grid-cols-[minmax(0,1fr)_400px] gap-5 items-start">
        <ScheduleList
          onSelectPatient={setSelectedPatient}
          selectedPatientId={selectedPatient?.id || null}
        />
        <PatientDetail patient={selectedPatient} />
      </div>
    </div>
  );
}
