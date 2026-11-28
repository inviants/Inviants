import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
} from "lucide-react";

function ProblemCard({
  problem,
  index = 0,
  attempted = false,
}) {
  const difficultyColor = {
    Easy: "bg-emerald-50 text-emerald-700",
    Medium: "bg-orange-50 text-orange-700",
    Hard: "bg-red-50 text-red-700",
  };

  return (
    <Link
      to={`/code-studio/problems/${problem.slug}`}
      className="group flex items-center justify-between gap-4 border-b border-gray-100 bg-white px-4 py-5 transition hover:bg-gray-50 sm:px-6"
    >
      {/* Problem Details */}
      <div className="flex min-w-0 items-center gap-4">
        <span className="text-xs text-gray-400">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-gray-900">
            {problem.title}
          </h3>

          <p className="mt-1 truncate text-xs text-gray-400">
            {problem.topic || "General"}
          </p>
        </div>
      </div>

      {/* Problem Information */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">

        {/* Category */}
        <span className="hidden text-xs text-gray-400 md:block">
          {problem.category || "Arrays"}
        </span>

        {/* Difficulty */}
        <span
          className={`hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-block ${
            difficultyColor[problem.difficulty] ||
            "bg-gray-100 text-gray-600"
          }`}
        >
          {problem.difficulty || "Unknown"}
        </span>

        {/* Submission Status */}
        <span
          className={`flex items-center gap-1.5 text-xs font-medium ${
            attempted
              ? "text-emerald-600"
              : "text-gray-400"
          }`}
        >
          {attempted ? (
            <CheckCircle2 size={15} />
          ) : (
            <Circle size={15} />
          )}

          <span className="hidden sm:inline">
            {attempted ? "Attempted" : "Unattempted"}
          </span>
        </span>

        {/* Arrow */}
        <ArrowUpRight
          size={16}
          className="text-gray-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gray-900"
        />
      </div>
    </Link>
  );
}

export default ProblemCard;