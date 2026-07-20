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
    <div className="grid grid-cols-4 gap-3 mb-[22px]">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-surface border border-line rounded-sm px-[15px] py-[13px] flex flex-col gap-[2px]"
        >
          <div className="font-mono text-[22px] font-medium tracking-tight">
            {stat.num}
          </div>
          <div className="text-[11.5px] text-muted flex items-center gap-[6px]">
            <span className={`w-[7px] h-[7px] rounded-full flex-none ${stat.dotColor}`} />
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
