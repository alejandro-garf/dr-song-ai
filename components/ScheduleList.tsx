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
    <div className="bg-surface border border-line rounded shadow">
      <div className="px-[18px] py-[15px] border-b border-line-soft flex items-center justify-between">
        <div className="font-semibold text-[14.5px] flex items-center gap-2">
          Today&apos;s schedule{" "}
          <span className="text-faint font-normal">· {patients.length}</span>
        </div>
      </div>
      <div className="flex flex-col">
        {patients.map((patient) => (
          <button
            key={patient.id}
            onClick={() => onSelectPatient(patient)}
            className={`
              grid grid-cols-[60px_1fr_auto] gap-[14px] items-center
              px-[18px] py-[13px] border-b border-line-soft last:border-b-0
              transition-all text-left relative
              hover:bg-jade-tint
              ${selectedPatientId === patient.id ? "bg-jade-soft" : ""}
            `}
          >
            {selectedPatientId === patient.id && (
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-jade" />
            )}
            <div className="font-mono text-[13px] text-muted font-medium">
              {patient.time}
            </div>
            <div>
              <div className="font-semibold text-[14px]">{patient.name}</div>
              <div className="text-[12.5px] text-muted mt-[1px]">
                {patient.svc}
              </div>
            </div>
            <div className="flex gap-[5px] justify-end flex-wrap max-w-[150px]">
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
