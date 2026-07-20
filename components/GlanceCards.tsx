import { patients } from "@/lib/data";

export default function GlanceCards() {
  // Calculate stats from patient data
  const visitsToday = patients.length;

  const balanceToCollect = patients.reduce((sum, p) => {
    const amount = parseFloat(p.pay.balance.replace(/[$,]/g, ""));
    return sum + amount;
  }, 0);

  const authDocsAlerts = patients.filter(
    (p) => p.alerts.some((a) => a.c === "red" || a.c === "amber")
  ).length;

  const intakePending = patients.filter((p) =>
    p.flags.some((f) => f.t.toLowerCase().includes("intake"))
  ).length;

  const stats = [
    {
      num: visitsToday,
      label: "Visits today",
      dotColor: "bg-jade",
    },
    {
      num: `$${balanceToCollect}`,
      label: "Balance to collect",
      dotColor: "bg-amber",
    },
    {
      num: authDocsAlerts,
      label: "Auth / docs alerts",
      dotColor: "bg-red",
    },
    {
      num: intakePending,
      label: "Intake pending",
      dotColor: "bg-blue",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl px-5 py-5 flex flex-col gap-2 border border-black/5"
          style={{
            boxShadow: '0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.8)'
          }}
        >
          <div className="font-mono text-[32px] font-bold tracking-tight text-[#1C1C1E]">
            {stat.num}
          </div>
          <div className="text-[14px] text-[#636366] flex items-center gap-2 font-semibold">
            <span className={`w-2.5 h-2.5 rounded-full flex-none ${stat.dotColor}`} style={{boxShadow: '0 2px 4px rgba(0,0,0,0.2)'}} />
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
