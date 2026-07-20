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
    grey: "bg-muted",
  };

  return (
    <div className="h-[7px] rounded-[20px] bg-line-soft overflow-hidden my-2">
      <div
        className={`h-full rounded-[20px] ${colorClasses[status]}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

export default function PatientDetail({ patient }: PatientDetailProps) {
  if (!patient) {
    return (
      <div className="bg-surface border border-line rounded shadow sticky top-[82px]">
        <div className="px-[26px] py-[50px] text-center text-faint">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            className="w-10 h-10 mx-auto mb-3 text-line block"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
          </svg>
          <div className="font-semibold text-muted text-[14px] mb-1">
            Select a patient
          </div>
          <div className="text-[13px]">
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
    <div className="bg-surface border border-line rounded shadow sticky top-[82px]">
      {/* Header */}
      <div className="px-[18px] py-[18px] border-b border-line-soft">
        <div className="flex justify-between items-start gap-[10px] mb-3">
          <div>
            <h2 className="font-display font-bold text-[20px] tracking-tight">
              {patient.name}
            </h2>
            <div className="text-[12.5px] text-muted mt-[2px]">
              {patient.meta}
            </div>
          </div>
          <Chip
            text={patient.network || "—"}
            color={patient.network === "In-network" ? "jade" : "grey"}
          />
        </div>

        {/* Alerts */}
        <div className="flex flex-col gap-[7px]">
          {patient.alerts.length > 0 ? (
            patient.alerts.map((alert, i) => (
              <div
                key={i}
                className={`
                  flex items-start gap-[9px] px-[11px] py-[9px] rounded-[9px] text-[12.5px] leading-snug
                  ${alert.c === "amber" ? "bg-amber-soft text-[#734710]" : "bg-red-soft text-[#7A2B22]"}
                `}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="w-[15px] h-[15px] flex-none mt-[1px]"
                >
                  <path d="M12 9v4M12 17h.01" />
                  <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
                </svg>
                <span>{alert.t}</span>
              </div>
            ))
          ) : (
            <div className="flex items-start gap-[9px] px-[11px] py-[9px] rounded-[9px] text-[12.5px] leading-snug bg-jade-tint text-jade">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-[15px] h-[15px] flex-none mt-[1px]"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>No alerts — cleared for today&apos;s visit.</span>
            </div>
          )}
        </div>
      </div>

      {/* Sections */}
      <div className="px-[18px] py-[6px] pb-[18px]">
        {/* Insurance */}
        <div className="py-[14px] border-b border-line-soft">
          <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mb-[9px]">
            Insurance
          </div>
          <div className="space-y-[3px]">
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Payer</span>
              <span className="font-medium text-right">{patient.payer}</span>
            </div>
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Member ID</span>
              <span className="font-medium font-mono text-right">
                {patient.member}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Plan</span>
              <span className="font-medium text-right">{patient.plan}</span>
            </div>
          </div>
        </div>

        {/* Authorization */}
        <div className="py-[14px] border-b border-line-soft">
          <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mb-[9px]">
            Authorization
          </div>
          <div className="space-y-[3px]">
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Visits used</span>
              <span className="font-medium font-mono text-right">
                {patient.auth.total
                  ? `${patient.auth.done} / ${patient.auth.total}`
                  : "No auth required"}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Status / expiry</span>
              <span className="font-medium text-right">{patient.auth.exp}</span>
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
        <div className="py-[14px] border-b border-line-soft">
          <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mb-[9px]">
            Payment
          </div>
          <div className="space-y-[3px]">
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Balance due</span>
              <span
                className={`font-medium font-mono text-right ${
                  patient.pay.balance !== "$0.00" ? "text-amber" : ""
                }`}
              >
                {patient.pay.balance}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Copay</span>
              <span className="font-medium font-mono text-right">
                {patient.pay.copay}
              </span>
            </div>
            <div className="flex justify-between gap-3 text-[13px]">
              <span className="text-muted">Last payment</span>
              <span className="font-medium font-mono text-right">
                {patient.pay.last}
              </span>
            </div>
          </div>
        </div>

        {/* Visits */}
        <div className="py-[14px] border-b border-line-soft">
          <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mb-[9px]">
            Visits — {patient.pkg.name}
          </div>
          <ProgressBar
            done={patient.pkg.done}
            total={patient.pkg.total}
            status={patient.pkg.c}
          />
          <div className="flex justify-between text-[12px] text-muted mt-[6px]">
            <span>
              <strong className="text-ink">{patient.pkg.done}</strong> completed
            </span>
            <span>
              <strong className="text-ink">
                {Math.max(patient.pkg.total - patient.pkg.done, 0)}
              </strong>{" "}
              remaining
            </span>
          </div>
        </div>

        {/* Documentation */}
        <div className="py-[14px] border-b border-line-soft">
          <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mb-[9px]">
            Documentation
          </div>
          <div className="space-y-[3px]">
            {patient.docs.map((doc, i) => (
              <div key={i} className="flex justify-between gap-3 text-[13px]">
                <span className="text-muted">{doc.t}</span>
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
        <div className="py-[14px] border-b border-line-soft">
          <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mb-[9px]">
            Services planned today
          </div>
          <div className="flex flex-col gap-[6px]">
            {patient.cpt.map((code, i) => (
              <div key={i} className="flex items-center gap-[10px] text-[13px]">
                <span className="font-mono font-medium bg-jade-tint text-jade px-[7px] py-[2px] rounded-[6px] text-[12px]">
                  {code.code}
                </span>
                <span>{code.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="py-[14px]">
          <div className="text-[10.5px] tracking-[0.07em] uppercase text-faint font-semibold mb-[9px]">
            Notes
          </div>
          <div className="bg-paper border border-line rounded-[9px] px-3 py-[10px] text-[12.5px] text-muted leading-relaxed">
            {patient.note}
          </div>
        </div>
      </div>
    </div>
  );
}
