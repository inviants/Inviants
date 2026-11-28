import { Search, SlidersHorizontal, X } from "lucide-react";

const difficulties = ["All", "Easy", "Medium", "Hard"];

function ProblemFilters({
  search,
  setSearch,
  difficulty,
  setDifficulty,
  topics = ["All"],
  selectedTopic,
  setSelectedTopic,
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="flex flex-col gap-4 md:flex-row">
        {/* Search */}
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search problems..."
            className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-10 text-sm outline-none transition focus:border-gray-400 focus:bg-white"
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Difficulty */}
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={17} className="text-gray-400" />

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none"
          >
            {difficulties.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Difficulties" : item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Topics */}
      <div className="mt-5 flex flex-wrap gap-2">
        {topics.map((topic) => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              selectedTopic === topic
                ? "bg-gray-900 text-white"
                : "border border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProblemFilters;