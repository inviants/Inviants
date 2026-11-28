import {
  Code2,
  CheckCircle2,
  Target,
  Flame,
} from "lucide-react";

const statsConfig = [
  {
    label: "Total",
    key: "total",
    icon: Code2,
  },
  {
    label: "Easy",
    key: "easy",
    icon: CheckCircle2,
  },
  {
    label: "Medium",
    key: "medium",
    icon: Target,
  },
  {
    label: "Hard",
    key: "hard",
    icon: Flame,
  },
];

export default function StatsSection({ stats }) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
      {statsConfig.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.key}
            className="group flex h-[68px] items-center gap-3 rounded-xl border border-black/10 bg-[#F2F0E6] px-4 transition-all duration-300 hover:border-[#F0440B] hover:shadow-sm"
          >
            {/* Icon */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F0440B]/10 transition-all duration-300 group-hover:bg-[#F0440B]">
              <Icon
                size={17}
                strokeWidth={1.8}
                className="text-[#F0440B] transition-colors duration-300 group-hover:text-white"
              />
            </div>

            {/* Number & Label */}
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="text-xl font-bold tracking-tight text-[#101010]">
                {stats[item.key]}
              </span>

              <span className="truncate text-xs font-semibold uppercase tracking-wide text-[#85847E]">
                {item.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}