import { useEffect, useState } from "react";
import { Layers3, LoaderCircle } from "lucide-react";
import { supabase } from "../../../lib/supabase";
import { useAuth } from "../../../context/AuthContext";
import { useProblems } from "../../hooks/useProblems";

export default function ProblemLibrary({ stats }) {
  const { user } = useAuth();
  const { problems = [] } = useProblems();

  const [solvedStats, setSolvedStats] = useState({
    easy: 0,
    medium: 0,
    hard: 0,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchSolvedStats = async () => {
      if (!user?.id) {
        setSolvedStats({
          easy: 0,
          medium: 0,
          hard: 0,
        });
        setLoading(false);
        return;
      }

      setLoading(true);

      const { data, error } = await supabase
        .from("submissions")
        .select("problem_id, status")
        .eq("user_id", user.id)
        .eq("status", "Accepted");

      if (!active) return;

      if (error) {
        console.error("Failed to fetch solved problems:", error);

        setSolvedStats({
          easy: 0,
          medium: 0,
          hard: 0,
        });

        setLoading(false);
        return;
      }

      // Unique accepted problem IDs
      const solvedIds = new Set(
        (data || []).map((item) => String(item.problem_id))
      );

      const counts = {
        easy: 0,
        medium: 0,
        hard: 0,
      };

      const countedIds = new Set();

      problems.forEach((problem) => {
        if (!problem) return;

        const id = String(problem.id ?? problem.slug);

        if (!solvedIds.has(id) || countedIds.has(id)) return;

        countedIds.add(id);

        const difficulty = problem.difficulty?.toLowerCase();

        if (difficulty === "easy") {
          counts.easy++;
        } else if (difficulty === "medium") {
          counts.medium++;
        } else if (difficulty === "hard") {
          counts.hard++;
        }
      });

      setSolvedStats(counts);
      setLoading(false);
    };

    fetchSolvedStats();

    return () => {
      active = false;
    };
  }, [user?.id, problems]);

  // Difficulty data
  const difficulty = [
    {
      label: "Easy",
      count: solvedStats.easy,
      color: "#10B981",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Medium",
      count: solvedStats.medium,
      color: "#F59E0B",
      bg: "bg-amber-500/10",
    },
    {
      label: "Hard",
      count: solvedStats.hard,
      color: "#3B82F6",
      bg: "bg-blue-500/10",
    },
  ];

  // Total solved
  const total = difficulty.reduce(
    (sum, item) => sum + item.count,
    0
  );

  // Calculate circle segments
  const easyDeg = total
    ? (solvedStats.easy / total) * 360
    : 0;

  const mediumDeg = total
    ? (solvedStats.medium / total) * 360
    : 0;

  const hardDeg = total
    ? (solvedStats.hard / total) * 360
    : 0;

  const progressGradient = `
    conic-gradient(
      from -90deg,
      #10B981 0deg ${easyDeg}deg,
      #F59E0B ${easyDeg}deg ${easyDeg + mediumDeg}deg,
      #3B82F6 ${easyDeg + mediumDeg}deg 360deg
    )
  `;

  return (
    <div
      className="
        group relative overflow-hidden
        rounded-2xl
        border border-[#E5E5E5]
        bg-white
        p-5
        transition-all duration-300
        hover:border-[#F0440B]/30
        dark:border-white/10
        dark:bg-[#171717]
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-black/[0.07] pb-3 dark:border-white/10">
        <h2 className="text-base font-bold tracking-tight text-[#171717] dark:text-white">
          DSA Overview
        </h2>

        <Layers3
          size={21}
          strokeWidth={1.8}
          className="text-[#444] dark:text-white/70"
        />
      </div>

      {/* Overview */}
      <div className="mt-5 flex items-center gap-7">

        {/* Circular Progress */}
        <div className="relative flex h-[108px] w-[108px] shrink-0 items-center justify-center">

          {/* Progress Ring */}
          <div
            className="absolute inset-0 rounded-full transition-all duration-700"
            style={{
              background:
                total > 0 ? progressGradient : "#E5E5E5",
              mask: "radial-gradient(farthest-side, transparent 86%, black 88%)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent 86%, black 88%)",
            }}
          />

          {/* Center Content */}
          <div className="relative flex flex-col items-center justify-center">
            {loading ? (
              <LoaderCircle
                size={24}
                className="animate-spin text-[#F0440B]"
              />
            ) : (
              <>
                <span className="text-[28px] font-bold leading-none tracking-tight text-[#171717] dark:text-white">
                  {total}
                </span>

                <span className="mt-1 text-xs font-medium text-[#858585]">
                  Solved
                </span>
              </>
            )}
          </div>
        </div>

        {/* Difficulty List */}
        <div className="min-w-0 flex-1">
          {difficulty.map((item, index) => (
            <div
              key={item.label}
              className={`
                flex items-center justify-between py-2.5
                ${
                  index !== 2
                    ? "border-b border-black/[0.06] dark:border-white/[0.08]"
                    : ""
                }
              `}
            >
              <div className="flex items-center gap-2.5">

                {/* Status Indicator */}
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full ${item.bg}`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                </span>

                <span className="text-sm font-medium text-[#666] dark:text-white/70">
                  {item.label}
                </span>
              </div>

              <span className="text-sm font-bold text-[#171717] dark:text-white">
                {loading ? "—" : item.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}