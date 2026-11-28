import { BookOpen, ArrowUpRight } from "lucide-react";

export default function AvailableTopics({ topics, totalTopics }) {
  return (
    <div className="flex flex-col gap-4 py-2 sm:flex-row sm:items-center sm:gap-6">

      {/* Topic Info */}
      <div className="flex shrink-0 items-center gap-2.5 sm:border-r sm:border-white/10 sm:pr-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F0440B]/10 text-[#F0440B]">
          <BookOpen size={16} strokeWidth={1.8} />
        </div>

        <div>
          <p className="text-xs font-semibold text-[#F2F0E6]">
            Explore Topics
          </p>
          <p className="mt-0.5 text-[10px] text-[#85847E]">
            {totalTopics} topics available
          </p>
        </div>
      </div>

      {/* Topic Navigation */}
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        {topics.slice(0, 8).map((topic, index) => (
          <span
            key={topic.name}
            className="group inline-flex cursor-default items-center gap-1.5 rounded-md border border-white/[0.08] px-3 py-1.5 text-[11px] font-medium text-[#A5A39B] transition-all duration-200 hover:border-[#F0440B]/40 hover:text-[#F0440B]"
          >
            <span className="h-1 w-1 rounded-full bg-[#F0440B]/60 transition-colors group-hover:bg-[#F0440B]" />
            {topic.name}
          </span>
        ))}

        {totalTopics > 8 && (
          <span className="px-2 py-1.5 text-[10px] font-semibold text-[#F0440B]">
            +{totalTopics - 8} more
          </span>
        )}
      </div>

      {/* Explore Indicator */}
      <div className="hidden shrink-0 items-center sm:flex">
        <ArrowUpRight
          size={16}
          className="text-[#85847E] transition-all duration-200 hover:text-[#F0440B]"
        />
      </div>

    </div>
  );
}