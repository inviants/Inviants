import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronRight, BookOpen } from "lucide-react";

export default function RecentProblems({ problems }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Recently Added Problems
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Explore the latest coding challenges.
          </p>
        </div>

        <Link
          to="/code-studio/problems"
          className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-black"
        >
          View all <ChevronRight size={16} />
        </Link>
      </div>

      {problems.length > 0 ? (
        <div className="space-y-1">
          {problems.map((problem, index) => (
            <Link
              key={problem.slug}
              to={`/code-studio/problems/${problem.slug}`}
              className="flex flex-col justify-between gap-3 rounded-xl px-3 py-4 transition hover:bg-gray-50 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-600">
                  {index + 1}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-gray-800">
                    {problem.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {problem.topic || "General"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-12 sm:pl-0">
                <span
                  className={`text-xs font-medium ${
                    problem.difficulty?.toLowerCase() === "easy"
                      ? "text-emerald-600"
                      : problem.difficulty?.toLowerCase() === "hard"
                      ? "text-red-600"
                      : "text-orange-600"
                  }`}
                >
                  {problem.difficulty}
                </span>

                <ArrowUpRight size={15} className="text-gray-400" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <BookOpen size={32} className="mx-auto text-gray-300" />

          <p className="mt-3 text-sm font-medium text-gray-700">
            No problems published yet
          </p>

          <p className="mt-1 text-xs text-gray-400">
            Published problems will appear here.
          </p>
        </div>
      )}
    </div>
  );
}