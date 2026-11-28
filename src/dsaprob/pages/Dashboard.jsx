import { useMemo, useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";

import { useProblems } from "../hooks/useProblems";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";
import WelcomeSection from "../components/dashboard/WelcomeSection";
import PersonalProgress from "../components/dashboard/PersonalProgress";
import ContinueLearning from "../components/dashboard/ContinueLearning";
import ProblemLibrary from "../components/dashboard/ProblemLibrary";
import ProgrammingLanguage from "../components/dashboard/ProgrammingLanguage";
import LanguageStats from "../components/dashboard/LanguageStats";

const POINTS = {
  easy: 10,
  medium: 20,
  hard: 40,
};

function Dashboard() {
  const { problems = [], loading, error, refetch } = useProblems();
  const { user } = useAuth();

  const userId = user?.id ?? null;

  const [userStats, setUserStats] = useState({
    solvedIds: [],
    bookmarks: 0,
    loading: false,
  });

  // Fetch logged-in user's progress
  useEffect(() => {
    let active = true;
    let channel = null;

    async function fetchUserStats() {
      if (!userId) {
        setUserStats({
          solvedIds: [],
          bookmarks: 0,
          loading: false,
        });
        return;
      }

      setUserStats((prev) => ({
        ...prev,
        loading: true,
      }));

      try {
        const [submissionResult, bookmarkResult] = await Promise.all([
          supabase
            .from("submissions")
            .select("problem_id, status")
            .eq("user_id", userId),

          supabase
            .from("bookmarks")
            .select("id", { count: "exact", head: true })
            .eq("user_id", userId),
        ]);

        if (submissionResult.error) throw submissionResult.error;
        if (bookmarkResult.error) throw bookmarkResult.error;

        if (!active) return;

        const solvedIds = new Set();

        (submissionResult.data || []).forEach((item) => {
          if (
            item?.problem_id != null &&
            String(item.status || "").trim().toLowerCase() === "accepted"
          ) {
            solvedIds.add(String(item.problem_id));
          }
        });

        setUserStats({
          solvedIds: [...solvedIds],
          bookmarks: bookmarkResult.count || 0,
          loading: false,
        });
      } catch (err) {
        console.error("Dashboard progress error:", err);

        if (active) {
          setUserStats({
            solvedIds: [],
            bookmarks: 0,
            loading: false,
          });
        }
      }
    }

    fetchUserStats();

    // Create Realtime channel only when user is logged in
    if (userId) {
      channel = supabase
        .channel(`dashboard-progress-${userId}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "submissions",
            filter: `user_id=eq.${userId}`,
          },
          () => {
            fetchUserStats();
          }
        )
        .subscribe();
    }

    return () => {
      active = false;

      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [userId]);

  // Calculate Dashboard Statistics and Points
  const stats = useMemo(() => {
    const validProblems = problems.filter(Boolean);

    const total = validProblems.length;

    const easy = validProblems.filter(
      (p) => String(p.difficulty || "").toLowerCase() === "easy"
    ).length;

    const medium = validProblems.filter(
      (p) => String(p.difficulty || "").toLowerCase() === "medium"
    ).length;

    const hard = validProblems.filter(
      (p) => String(p.difficulty || "").toLowerCase() === "hard"
    ).length;

    const topics = new Set(
      validProblems
        .map((p) => p.topic)
        .filter(Boolean)
        .flatMap((topic) =>
          topic.split(",").map((t) => t.trim()).filter(Boolean)
        )
    );

    // Match unique Accepted submissions with available problems
    const solvedIdSet = new Set(userStats.solvedIds);

    const solvedProblems = validProblems.filter((problem) => {
      const problemId = problem.id ?? problem.slug;

      if (problemId == null) return false;

      return solvedIdSet.has(String(problemId));
    });

    // Calculate points according to difficulty
    const points = solvedProblems.reduce((totalPoints, problem) => {
      const difficulty = String(problem.difficulty || "").toLowerCase();

      return totalPoints + (POINTS[difficulty] || 0);
    }, 0);

    const solved = solvedProblems.length;

    const progress = total
      ? Math.min(100, Math.round((solved / total) * 100))
      : 0;

    return {
      total,
      easy,
      medium,
      hard,
      topics: topics.size,
      solved,
      points,
      bookmarks: userStats.bookmarks,
      progress,
    };
  }, [problems, userStats]);

  // Calculate Topic Distribution
  const topics = useMemo(() => {
    const topicMap = {};

    problems.filter(Boolean).forEach((problem) => {
      (problem.topic || "")
        .split(",")
        .map((topic) => topic.trim())
        .filter(Boolean)
        .forEach((topic) => {
          topicMap[topic] = (topicMap[topic] || 0) + 1;
        });
    });

    return Object.entries(topicMap)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total);
  }, [problems]);

  // Recently Added Problems
  const recentProblems = useMemo(
    () => problems.filter(Boolean).slice().reverse().slice(0, 5),
    [problems]
  );

  // Loading State
  if (loading) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f8fafc] dark:bg-[#111111]">
        <img
          src="/images/antsanis.gif"
          alt="Loading..."
          className="h-24 w-24 object-contain"
        />

        <p className="mt-4 text-sm font-medium text-gray-500 dark:text-gray-400">
          Preparing your workspace...
        </p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#f8fafc] px-5 text-center dark:bg-[#111111]">
        <AlertCircle size={35} className="text-red-500" />

        <h2 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
          Unable to load dashboard
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          {error}
        </p>

        <button
          onClick={refetch}
          className="mt-5 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-8 transition-colors dark:bg-[#111111] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <WelcomeSection />

        {/* PERSONAL PROGRESS */}
        <PersonalProgress
          stats={stats}
          loading={userStats.loading}
        />

        {/* DASHBOARD CONTENT */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">

          <div className="space-y-6 lg:col-span-2">
            <ContinueLearning stats={stats} />
          </div>

            {/* <div className="space-y-6 lg:col-span-2">
           <ProgrammingLanguage/>
          </div> */}
         

          <div className="space-y-6">
            <ProblemLibrary stats={stats} />
          </div>

          {/* <div className="space-y-6">
            <LanguageStats/>
          </div> */}


          
        </div>

        {/* FOOTER */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-gray-200 py-6 text-xs text-gray-400 dark:border-white/10 sm:flex-row">
          <p>© 2026 INVIANTS Code Studio</p>

          <p>
            Built for developers who love problem solving.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;