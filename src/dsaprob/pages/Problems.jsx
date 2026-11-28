import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  RefreshCw,
  X,
  Bookmark,
  BookmarkCheck,
  LoaderCircle,
} from "lucide-react";

import { getProblems } from "../services/problemService";
import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

const difficulties = ["All", "Easy", "Medium", "Hard"];

function Problems() {
  const { user } = useAuth();

  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [selectedTopic, setSelectedTopic] = useState("All");

  const [solvedProblems, setSolvedProblems] = useState(new Set());
  const [attemptedProblems, setAttemptedProblems] = useState(new Set());
  const [bookmarkedProblems, setBookmarkedProblems] = useState(new Set());

  const [userDataLoading, setUserDataLoading] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(null);

  // Load Problems
  const loadProblems = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProblems();

      setProblems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load problems.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProblems();
  }, []);

  // Fetch Submissions and Bookmarks
  useEffect(() => {
    let active = true;

    if (!user?.id) {
      setSolvedProblems(new Set());
      setAttemptedProblems(new Set());
      setBookmarkedProblems(new Set());
      setUserDataLoading(false);
      return;
    }

    // Fetch submissions and bookmarks
    const fetchUserData = async () => {
      try {
        const [submissionResult, bookmarkResult] = await Promise.all([
          supabase
            .from("submissions")
            .select("problem_id, status")
            .eq("user_id", user.id),

          supabase
            .from("bookmarks")
            .select("problem_id")
            .eq("user_id", user.id),
        ]);

        if (submissionResult.error) {
          throw submissionResult.error;
        }

        if (bookmarkResult.error) {
          throw bookmarkResult.error;
        }

        if (!active) return;

        const attempted = new Set();
        const solved = new Set();

        (submissionResult.data || []).forEach((item) => {
          const id = String(item.problem_id);

          // Any submission means attempted
          attempted.add(id);

          // Accepted submission means solved
          if (
            String(item.status || "").trim().toLowerCase() === "accepted"
          ) {
            solved.add(id);
          }
        });

        setAttemptedProblems(attempted);
        setSolvedProblems(solved);

        setBookmarkedProblems(
          new Set(
            (bookmarkResult.data || []).map((item) =>
              String(item.problem_id)
            )
          )
        );
      } catch (err) {
        console.error("Unable to fetch user problem data:", err);
      } finally {
        if (active) {
          setUserDataLoading(false);
        }
      }
    };

    setUserDataLoading(true);

    fetchUserData();

    // Listen for new submissions
    const channel = supabase
      .channel(`problems-submissions-${user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "submissions",
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchUserData();
        }
      )
      .subscribe();

    // Refresh when returning to the page
    const handleFocus = () => {
      fetchUserData();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        fetchUserData();
      }
    };

    window.addEventListener("focus", handleFocus);

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    // Fallback refresh every 5 seconds
    const interval = setInterval(() => {
      fetchUserData();
    }, 5000);

    return () => {
      active = false;

      clearInterval(interval);

      window.removeEventListener("focus", handleFocus);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      supabase.removeChannel(channel);
    };
  }, [user?.id]);

  // Toggle Bookmark
  const handleBookmark = async (problem) => {
    if (!user) return;

    const problemId = String(problem.id ?? problem.slug);

    if (bookmarkLoading === problemId) return;

    const isBookmarked = bookmarkedProblems.has(problemId);

    try {
      setBookmarkLoading(problemId);

      if (isBookmarked) {
        const { error } = await supabase
          .from("bookmarks")
          .delete()
          .eq("user_id", user.id)
          .eq("problem_id", problemId);

        if (error) throw error;

        setBookmarkedProblems((prev) => {
          const updated = new Set(prev);
          updated.delete(problemId);
          return updated;
        });
      } else {
        const { error } = await supabase
          .from("bookmarks")
          .insert({
            user_id: user.id,
            problem_id: problemId,
          });

        if (error) throw error;

        setBookmarkedProblems((prev) => {
          const updated = new Set(prev);
          updated.add(problemId);
          return updated;
        });
      }
    } catch (err) {
      console.error("Bookmark operation failed:", err);
      alert(err.message || "Unable to update bookmark.");
    } finally {
      setBookmarkLoading(null);
    }
  };

  // Topics
  const topics = useMemo(() => {
    const uniqueTopics = [
      ...new Set(
        problems
          .map((problem) => problem.topic)
          .filter(Boolean)
          .flatMap((topic) =>
            topic.split(",").map((item) => item.trim())
          )
      ),
    ];

    return ["All", ...uniqueTopics];
  }, [problems]);

  // Filter Problems
  const filteredProblems = useMemo(() => {
    return problems.filter((problem) => {
      const matchesSearch =
        problem.title?.toLowerCase().includes(search.toLowerCase()) ||
        problem.topic?.toLowerCase().includes(search.toLowerCase()) ||
        problem.tags?.toLowerCase().includes(search.toLowerCase());

      const matchesDifficulty =
        difficulty === "All" ||
        problem.difficulty?.toLowerCase() === difficulty.toLowerCase();

      const matchesTopic =
        selectedTopic === "All" ||
        problem.topic
          ?.split(",")
          .map((topic) => topic.trim().toLowerCase())
          .includes(selectedTopic.toLowerCase());

      return matchesSearch && matchesDifficulty && matchesTopic;
    });
  }, [problems, search, difficulty, selectedTopic]);

  // Difficulty Style
  const getDifficultyStyle = (level) => {
    switch (level?.toLowerCase()) {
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

  return (
    <div className="min-h-screen bg-[#f8fafc] px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold tracking-widest text-gray-400">
              INVIANTS CODE STUDIO
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Practice Problems
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Sharpen your problem-solving skills with curated challenges.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3">
            <Code2 size={18} className="text-gray-500" />
            <span className="text-sm font-semibold text-gray-800">
              {problems.length} Problems
            </span>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by problem title, topic or tag..."
                className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-gray-400 focus:bg-white"
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal size={17} className="text-gray-400" />

              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none sm:flex-none"
              >
                {difficulties.map((item) => (
                  <option key={item} value={item}>
                    {item === "All" ? "All Difficulties" : item}
                  </option>
                ))}
              </select>

              <button
                onClick={loadProblems}
                className="rounded-xl border border-gray-200 p-3 text-gray-500 transition hover:bg-gray-50"
                title="Refresh problems"
              >
                <RefreshCw size={17} />
              </button>
            </div>
          </div>

          {/* Topic Filters */}
          <div className="mt-5 flex flex-wrap gap-2">
            {topics.map((topic) => (
              <button
                key={topic}
                onClick={() => setSelectedTopic(topic)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  selectedTopic === topic
                    ? "bg-gray-900 text-white"
                    : "border border-gray-200 bg-white text-gray-500 hover:bg-gray-50"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Problem List */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <div>
              <h2 className="font-bold text-gray-900">
                All Problems
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Showing {filteredProblems.length} of {problems.length} problems
              </p>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <img
                src="/images/antsani.gif"
                alt="INVIANTS Loading"
                className="h-28 w-28 object-contain"
              />

              <p className="mt-3 text-sm font-medium text-gray-500">
                Loading problems...
              </p>
            </div>
          ) : error ? (
            <div className="px-5 py-16 text-center">
              <p className="font-semibold text-red-600">
                Unable to load problems
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {error}
              </p>

              <button
                onClick={loadProblems}
                className="mt-5 rounded-xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Try Again
              </button>
            </div>
          ) : filteredProblems.length === 0 ? (
            <div className="px-5 py-20 text-center">
              <Search size={30} className="mx-auto text-gray-300" />

              <h3 className="mt-4 font-semibold text-gray-800">
                No problems found
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                Try changing your search or filters.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setDifficulty("All");
                  setSelectedTopic("All");
                }}
                className="mt-4 text-sm font-semibold text-gray-900 underline"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">

                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
                  <tr>
                    <th className="px-6 py-4">Problem</th>
                    <th className="px-6 py-4">Topic</th>
                    <th className="px-6 py-4">Difficulty</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Save</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredProblems.map((problem, index) => {
                    const problemId = String(
                      problem.id ?? problem.slug
                    );

                    const isSolved = solvedProblems.has(problemId);
                    const isAttempted = attemptedProblems.has(problemId);
                    const isBookmarked = bookmarkedProblems.has(problemId);

                    return (
                      <tr
                        key={problem.slug || index}
                        className="transition hover:bg-gray-50"
                      >
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-gray-400">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <div>
                              <h3 className="text-sm font-semibold text-gray-900">
                                {problem.title}
                              </h3>

                              <p className="mt-1 max-w-xs truncate text-xs text-gray-400">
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

                        {/* Status */}
                        <td className="px-6 py-5">
                          {userDataLoading ? (
                            <LoaderCircle
                              size={15}
                              className="animate-spin text-gray-400"
                            />
                          ) : (
                            <span
                              className={`flex items-center gap-1.5 text-xs font-medium ${
                                isSolved
                                  ? "text-emerald-600"
                                  : isAttempted
                                  ? "text-orange-500"
                                  : "text-gray-400"
                              }`}
                            >
                              <CheckCircle2 size={14} />

                              {isSolved
                                ? "Solved"
                                : isAttempted
                                ? "Attempted"
                                : "Unattempted"}
                            </span>
                          )}
                        </td>

                        {/* Bookmark */}
                        <td className="px-6 py-5">
                          {!user ? (
                            <Link
                              to="/code-studio/login"
                              title="Login to bookmark"
                              className="inline-flex rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-900"
                            >
                              <Bookmark size={18} />
                            </Link>
                          ) : (
                            <button
                              onClick={() => handleBookmark(problem)}
                              disabled={bookmarkLoading === problemId}
                              title={
                                isBookmarked
                                  ? "Remove bookmark"
                                  : "Save problem"
                              }
                              className={`rounded-lg p-2 transition disabled:opacity-50 ${
                                isBookmarked
                                  ? "bg-blue-50 text-blue-600"
                                  : "text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                              }`}
                            >
                              {bookmarkLoading === problemId ? (
                                <LoaderCircle
                                  size={18}
                                  className="animate-spin"
                                />
                              ) : isBookmarked ? (
                                <BookmarkCheck size={18} />
                              ) : (
                                <Bookmark size={18} />
                              )}
                            </button>
                          )}
                        </td>

                        {/* Action */}
                        <td className="px-6 py-5 text-right">
                          <Link
                            to={`/code-studio/problems/${problem.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white"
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
          )}
        </div>

        <p className="mt-6 text-center text-xs text-gray-400">
          More challenges are added regularly. Keep practicing!
        </p>

      </div>
    </div>
  );
}

export default Problems;