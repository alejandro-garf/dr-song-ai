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
    <div className="grid grid-cols-4 gap-3 mb-5">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-ios-card border ios-hairline border-ios-separator rounded-ios-sm px-4 py-4 flex flex-col gap-1.5"
          style={{
            boxShadow: '0 2px 8px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04), inset 0 0 0 0.5px rgba(255,255,255,0.5)'
          }}
        >
          <div className="font-mono text-[26px] font-semibold tracking-tight text-ios-label">
            {stat.num}
          </div>
          <div className="text-[13px] text-ios-secondary flex items-center gap-2 font-medium">
            <span className={`w-2 h-2 rounded-full flex-none ${stat.dotColor} shadow-sm`} />
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
