import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  Circle,
  LoaderCircle,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import { useAuth } from "../../context/AuthContext";

function ProblemTable({ problems = [] }) {
  const { user } = useAuth();

  const [attemptedIds, setAttemptedIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  const getProblemId = (problem) =>
    String(problem?.id ?? problem?.slug ?? "");

  const getDifficultyStyle = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "bg-emerald-50 text-emerald-700";
      case "medium":
        return "bg-orange-50 text-orange-700";
      case "hard":
        return "bg-red-50 text-red-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const fetchSubmissions = useCallback(async () => {
    if (!user?.id) {
      setAttemptedIds(new Set());
      return;
    }

    try {
      const { data, error } = await supabase
        .from("submissions")
        .select("problem_id")
        .eq("user_id", user.id);

      if (error) throw error;

      const ids = new Set(
        (data || []).map((item) => String(item.problem_id))
      );

      setAttemptedIds(ids);
    } catch (error) {
      console.error("Submission status error:", error);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    if (!user?.id) {
      setAttemptedIds(new Set());
      return;
    }

    setLoading(true);
    fetchSubmissions();

    // Listen for new submissions
    const channel = supabase
      .channel(`submission-status-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "submissions",
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchSubmissions();
        }
      )
      .subscribe();

    // Refresh when returning to the page
    const handleFocus = () => fetchSubmissions();

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchSubmissions();
      }
    };

    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);

    // Fallback refresh every 3 seconds
    const interval = setInterval(() => {
      fetchSubmissions();
    }, 3000);

    return () => {
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
      clearInterval(interval);
      supabase.removeChannel(channel);
    };
  }, [user?.id, fetchSubmissions]);

  if (!problems.length) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center">
        <p className="font-semibold text-gray-800">
          No problems found
        </p>
        <p className="mt-2 text-sm text-gray-400">
          Try changing your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
        <div>
          <h2 className="font-bold text-gray-900">
            All Problems
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            {problems.length} problems available
          </p>
        </div>

        {loading && (
          <LoaderCircle
            size={17}
            className="animate-spin text-gray-400"
          />
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[650px] text-left">
          <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
            <tr>
              <th className="px-6 py-4">Problem</th>
              <th className="px-6 py-4">Topic</th>
              <th className="px-6 py-4">Difficulty</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {problems.map((problem, index) => {
              const problemId = getProblemId(problem);
              const isAttempted = attemptedIds.has(problemId);

              return (
                <tr
                  key={problemId || index}
                  className="transition hover:bg-gray-50"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          {problem.title}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {problem.tags || "DSA"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5 text-sm text-gray-500">
                    {problem.topic || "General"}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getDifficultyStyle(
                        problem.difficulty
                      )}`}
                    >
                      {problem.difficulty || "Unknown"}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    {isAttempted ? (
                      <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                        <CheckCircle2 size={15} />
                        Attempted
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-xs text-gray-400">
                        <Circle size={15} />
                        Unattempted
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-5 text-right">
                    <Link
                      to={`/code-studio/problems/${problem.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-900 hover:text-white"
                    >
                      Solve
                      <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProblemTable;