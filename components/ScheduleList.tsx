"use client";

import { patients, type Patient, type ChipColor } from "@/lib/data";

interface ScheduleListProps {
  onSelectPatient: (patient: Patient) => void;
  selectedPatientId: string | null;
}

function Chip({ text, color }: { text: string; color: ChipColor }) {
  const colorClasses: Record<ChipColor, string> = {
    amber: "bg-amber-soft text-amber",
    red: "bg-red-soft text-red",
    jade: "bg-jade-soft text-jade",
    blue: "bg-blue-soft text-blue",
    grey: "bg-[#EFF1EF] text-muted",
  };

  return (
    <span
      className={`text-[11px] font-semibold px-2 py-[2px] rounded-[20px] whitespace-nowrap inline-flex items-center gap-1 ${colorClasses[color]}`}
    >
      {text}
    </span>
  );
}

export default function ScheduleList({
  onSelectPatient,
  selectedPatientId,
}: ScheduleListProps) {
  return (
    <div
      className="bg-ios-card border ios-hairline border-ios-separator rounded-ios overflow-hidden"
      style={{
        boxShadow: '0 2px 10px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06), inset 0 0 0 0.5px rgba(255,255,255,0.5)'
      }}
    >
      <div className="px-5 py-4 border-b ios-hairline border-ios-separator flex items-center justify-between bg-gradient-to-b from-white to-[#FAFAFA]">
        <div className="font-semibold text-[17px] text-ios-label flex items-center gap-2">
          Today&apos;s schedule{" "}
          <span className="text-ios-tertiary font-normal">· {patients.length}</span>
        </div>
      </div>
      <div className="flex flex-col">
        {patients.map((patient) => (
          <button
            key={patient.id}
            onClick={() => onSelectPatient(patient)}
            className={`
              grid grid-cols-[64px_1fr_auto] gap-4 items-center
              px-5 py-3.5 border-b ios-hairline border-ios-separator last:border-b-0
              transition-all text-left relative active:scale-press
              hover:bg-ios-fill
              ${selectedPatientId === patient.id ? "bg-jade/5" : ""}
            `}
          >
            {selectedPatientId === patient.id && (
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-jade" />
            )}
            <div className="font-mono text-[15px] text-ios-secondary font-medium">
              {patient.time}
            </div>
            <div>
              <div className="font-semibold text-[15px] text-ios-label">{patient.name}</div>
              <div className="text-[14px] text-ios-secondary mt-0.5">
                {patient.svc}
              </div>
            </div>
            <div className="flex gap-1.5 justify-end flex-wrap max-w-[160px]">
              {patient.flags.map((flag, i) => (
                <Chip key={i} text={flag.t} color={flag.c} />
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
