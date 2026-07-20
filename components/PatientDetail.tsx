import { type Patient, type ChipColor } from "@/lib/data";

interface PatientDetailProps {
  patient: Patient | null;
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
      className={`text-[11px] font-semibold px-2 py-[2px] rounded-[20px] whitespace-nowrap ${colorClasses[color]}`}
    >
      {text}
    </span>
  );
}

function ProgressBar({
  done,
  total,
  status,
}: {
  done: number;
  total: number;
  status: ChipColor;
}) {
  const percentage = total ? Math.round((done / total) * 100) : 0;
  const colorClasses: Record<ChipColor, string> = {
    jade: "bg-jade",
    amber: "bg-amber",
    red: "bg-red",
    blue: "bg-blue",
    grey: "bg-ios-secondary",
  };

  return (
    <div className="h-2 rounded-full bg-ios-separator overflow-hidden my-2">
      <div
        className={`h-full rounded-full ${colorClasses[status]}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default function PatientDetail({ patient }: PatientDetailProps) {
  if (!patient) {
    return (
      <div
        className="bg-white rounded-2xl sticky top-[90px] border border-black/5"
        style={{
          boxShadow: '0 12px 32px rgba(0,0,0,0.12), 0 4px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9)'
        }}
      >
        <div className="px-6 py-16 text-center text-[#8E8E93]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="w-12 h-12 mx-auto mb-3 text-ios-separator block"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
          </svg>
          <div className="font-semibold text-ios-secondary text-[15px] mb-1">
            Select a patient
          </div>
          <div className="text-[14px]">
            Insurance, payments, visits, documentation and alerts — all here.
          </div>
        </div>
      </div>
    );
  }

  const authPct = patient.auth.total
    ? Math.round((patient.auth.done / patient.auth.total) * 100)
    : 0;
  const pkgPct = patient.pkg.total
    ? Math.round((patient.pkg.done / patient.pkg.total) * 100)
    : 0;

  return (
    <div
      className="bg-white rounded-2xl sticky top-[90px] overflow-hidden border border-black/5"
      style={{
        boxShadow: '0 12px 32px rgba(0,0,0,0.15), 0 4px 8px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.9)'
      }}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-black/5 bg-gradient-to-b from-white via-white to-gray-50/30">
        <div className="flex justify-between items-start gap-3 mb-3">
          <div>
            <h2 className="font-display font-bold text-[22px] tracking-tight text-ios-label">
              {patient.name}
            </h2>
            <div className="text-[14px] text-ios-secondary mt-1">
              {patient.meta}
            </div>
          </div>
          <Chip
            text={patient.network || "—"}
            color={patient.network === "In-network" ? "jade" : "grey"}
          />
        </div>

        {/* Alerts */}
        <div className="flex flex-col gap-2">
          {patient.alerts.length > 0 ? (
            patient.alerts.map((alert, i) => (
              <div
                key={i}
                className={`
                  flex items-start gap-2.5 px-3 py-2.5 rounded-ios-xs text-[14px] leading-snug
                  ${alert.c === "amber" ? "bg-amber-soft text-[#734710]" : "bg-red-soft text-[#7A2B22]"}
                `}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="w-4 h-4 flex-none mt-0.5"
                >
                  <path d="M12 9v4M12 17h.01" />
                  <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                </svg>
                <span>{alert.t}</span>
              </div>
            ))
          ) : (
            <div className="flex items-start gap-2.5 px-3 py-2.5 rounded-ios-xs text-[14px] leading-snug bg-jade-tint text-jade">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-4 h-4 flex-none mt-0.5"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>No alerts — cleared for today&apos;s visit.</span>
            </div>
          )}
        </div>
      </div>

      {/* Sections */}
      <div className="px-5 py-2 pb-5">
        {/* Insurance */}
        <div className="py-4 border-b ios-hairline border-ios-separator">
          <div className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2.5">
            Insurance
          </div>
          <div className="space-y-1">
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Payer</span>
              <span className="font-medium text-right text-ios-label">{patient.payer}</span>
            </div>
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Member ID</span>
              <span className="font-medium font-mono text-right text-ios-label">
                {patient.member}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Plan</span>
              <span className="font-medium text-right text-ios-label">{patient.plan}</span>
            </div>
          </div>
        </div>

        {/* Authorization */}
        <div className="py-4 border-b ios-hairline border-ios-separator">
          <div className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2.5">
            Authorization
          </div>
          <div className="space-y-1">
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Visits used</span>
              <span className="font-medium font-mono text-right text-ios-label">
                {patient.auth.total
                  ? `${patient.auth.done} / ${patient.auth.total}`
                  : "No auth required"}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Status / expiry</span>
              <span className="font-medium text-right text-ios-label">{patient.auth.exp}</span>
            </div>
          </div>
          {patient.auth.total > 0 && (
            <ProgressBar
              done={patient.auth.done}
              total={patient.auth.total}
              status={patient.auth.status}
            />
          )}
        </div>

        {/* Payment */}
        <div className="py-4 border-b ios-hairline border-ios-separator">
          <div className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2.5">
            Payment
          </div>
          <div className="space-y-1">
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Balance due</span>
              <span
                className={`font-medium font-mono text-right ${
                  patient.pay.balance !== "$0.00" ? "text-amber" : "text-ios-label"
                }`}
              >
                {patient.pay.balance}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Copay</span>
              <span className="font-medium font-mono text-right text-ios-label">
                {patient.pay.copay}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[14px]">
              <span className="text-ios-secondary">Last payment</span>
              <span className="font-medium font-mono text-right text-ios-label">
                {patient.pay.last}
              </span>
            </div>
          </div>
        </div>

        {/* Visits */}
        <div className="py-4 border-b ios-hairline border-ios-separator">
          <div className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2.5">
            Visits — {patient.pkg.name}
          </div>
          <ProgressBar
            done={patient.pkg.done}
            total={patient.pkg.total}
            status={patient.pkg.c}
          />
          <div className="flex justify-between text-[13px] text-ios-secondary mt-2">
            <span>
              <strong className="text-ios-label">{patient.pkg.done}</strong> completed
            </span>
            <span>
              <strong className="text-ios-label">
                {Math.max(patient.pkg.total - patient.pkg.done, 0)}
              </strong>{" "}
              remaining
            </span>
          </div>
        </div>

        {/* Documentation */}
        <div className="py-4 border-b ios-hairline border-ios-separator">
          <div className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2.5">
            Documentation
          </div>
          <div className="space-y-1">
            {patient.docs.map((doc, i) => (
              <div key={i} className="flex justify-between gap-3 text-[14px]">
                <span className="text-ios-secondary">{doc.t}</span>
                <span className="text-right">
                  <Chip
                    text={doc.ok ? "Complete" : "Missing"}
                    color={doc.ok ? "jade" : "amber"}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Services planned today */}
        <div className="py-4 border-b ios-hairline border-ios-separator">
          <div className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2.5">
            Services planned today
          </div>
          <div className="flex flex-col gap-2">
            {patient.cpt.map((code, i) => (
              <div key={i} className="flex items-center gap-2.5 text-[14px]">
                <span className="font-mono font-medium bg-jade-tint text-jade px-2 py-1 rounded-ios-xs text-[13px]">
                  {code.code}
                </span>
                <span className="text-ios-label">{code.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="py-4">
          <div className="text-[11px] tracking-[0.08em] uppercase text-ios-tertiary font-semibold mb-2.5">
            Notes
          </div>
          <div className="bg-ios-bg border ios-hairline border-ios-separator rounded-ios-xs px-3 py-2.5 text-[14px] text-ios-secondary leading-relaxed">
            {patient.note}
          </div>
        </div>
      </div>
    </div>
  );
}
