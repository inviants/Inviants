import { Link } from "react-router-dom";
import { Code2, ArrowUpRight } from "lucide-react";
import { useProblems } from "../../hooks/useProblems";

export default function ContinueLearning() {
  const { problems = [], loading } = useProblems();

  const counts = problems.reduce(
    (acc, problem) => {
      const difficulty = problem?.difficulty?.toLowerCase();

      if (difficulty === "easy") acc.easy++;
      else if (difficulty === "medium") acc.medium++;
      else if (difficulty === "hard") acc.hard++;

      return acc;
    },
    { easy: 0, medium: 0, hard: 0 }
  );

  const difficultyStats = [
    { label: "Easy", count: counts.easy, color: "#10B981" },
    { label: "Medium", count: counts.medium, color: "#F59E0B" },
    { label: "Hard", count: counts.hard, color: "#3B82F6" },
  ];

  return (
    <section className="relative flex min-h-[180px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#171717] p-7 sm:p-8">

      {/* Header */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F0440B]">
              Practice & Improve
            </p>

            <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Data Structures{" "}
              <span className="text-[#F0440B]">&</span> Algorithms
            </h2>
          </div>

          <Code2
            size={24}
            strokeWidth={1.8}
            className="text-[#F0440B]"
          />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#888]">
          Explore coding challenges and improve your problem-solving skills.
        </p>
      </div>

      {/* Bottom Section */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">

        {/* Difficulty Summary - Left */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {difficultyStats.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />

              <span className="text-xs text-[#999]">
                {item.label}
              </span>

              <span className="text-sm font-bold text-white">
                {loading ? "—" : item.count}
              </span>
            </div>
          ))}
        </div>

        {/* Start Practicing - Right */}
        <Link
          to="/code-studio/problems"
          className="group inline-flex items-center gap-2 rounded-lg bg-[#F0440B] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#D83B09]"
        >
          <Code2 size={15} />

          Start Practicing

          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}