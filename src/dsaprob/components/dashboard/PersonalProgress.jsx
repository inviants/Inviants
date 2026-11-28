import {
  Bookmark,
  CheckCircle2,
  Target,
  Trophy,
} from "lucide-react";

function PersonalProgress({ stats, loading = false }) {
  return (
    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">

      {/* Problems Solved */}
      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#191919]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Problems Solved
          </p>
          <CheckCircle2 size={18} className="text-green-500" />
        </div>

        <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          {loading ? "..." : stats.solved}
        </h3>
      </div>

      {/* Total Points */}
      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#191919]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Total Points
          </p>
          <Trophy size={18} className="text-yellow-500" />
        </div>

        <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          {loading ? "..." : stats.points ?? 0}
        </h3>
      </div>

      {/* Bookmarked */}
      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#191919]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Bookmarked
          </p>
          <Bookmark size={18} className="text-blue-500" />
        </div>

        <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          {loading ? "..." : stats.bookmarks}
        </h3>
      </div>

      {/* Overall Progress */}
      <div className="rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#191919]">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
            Overall Progress
          </p>
          <Target size={18} className="text-purple-500" />
        </div>

        <h3 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
          {loading ? "..." : `${stats.progress}%`}
        </h3>
      </div>

    </div>
  );
}

export default PersonalProgress;