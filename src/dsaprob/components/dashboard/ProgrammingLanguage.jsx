import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Code2,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const languages = [
  { name: "Java", value: "java" },
  { name: "C", value: "c" },
  { name: "C++", value: "cpp" },
  { name: "Python", value: "python" },
  { name: "JavaScript", value: "javascript" },
  { name: "C#", value: "csharp" },
  { name: "Go", value: "go" },
  { name: "Rust", value: "rust" },
];

export default function ProgrammingLanguage() {
  const [selectedLanguage, setSelectedLanguage] = useState("java");

  return (
    <section className="relative flex min-h-[180px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#171717] p-5 sm:p-6">

      {/* Header */}
      <div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F0440B]">
              Learn & Explore
            </p>

            <h2 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Programming{" "}
              <span className="text-[#F0440B]">Languages</span>
            </h2>
          </div>

          <Code2
            size={24}
            strokeWidth={1.8}
            className="text-[#F0440B]"
          />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#888]">
          Choose a programming language and start building your coding skills.
        </p>
      </div>

      {/* Bottom Section */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">

        {/* Language Selector */}
        <div className="relative min-w-[160px]">
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-full appearance-none rounded-lg border border-white/10 bg-[#222] px-4 py-3 pr-10 text-xs font-semibold text-white outline-none transition-colors focus:border-[#F0440B] cursor-pointer"
          >
            {languages.map((language) => (
              <option
                key={language.value}
                value={language.value}
                className="bg-[#222] text-white"
              >
                {language.name}
              </option>
            ))}
          </select>

          <ChevronDown
            size={15}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#888]"
          />
        </div>

        {/* Start Learning */}
        <Link
          to={`/programming/${selectedLanguage}`}
          className="group inline-flex items-center gap-2 rounded-lg bg-[#F0440B] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#D83B09]"
        >
          <Code2 size={15} />

          Start Learning

          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </section>
  );
}