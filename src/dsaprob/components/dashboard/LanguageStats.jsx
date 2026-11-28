import { useState } from "react";
import { Link } from "react-router-dom";
import { Code2, Layers3 } from "lucide-react";

const languages = [
  { name: "Java", value: "java", color: "#F0440B" },
  { name: "Python", value: "python", color: "#3B82F6" },
  { name: "C++", value: "cpp", color: "#A855F7" },
  { name: "JavaScript", value: "javascript", color: "#EAB308" },
  { name: "C", value: "c", color: "#10B981" },
];

export default function LanguageStats() {
  const [selectedLanguage, setSelectedLanguage] = useState("java");

  const selected = languages.find(
    (language) => language.value === selectedLanguage
  );

  return (
    <section className="w-full rounded-2xl border border-[#F0440B]/30 bg-[#171717] p-5">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
        <h2 className="text-sm font-bold text-white">
          Programming Languages
        </h2>

        <Layers3 size={21} className="text-[#999]" />
      </div>

      {/* Content */}
      <div className="mt-5 flex items-center gap-6">

        {/* Circular Indicator */}
        <div className="relative flex h-[108px] w-[108px] shrink-0 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(${selected?.color} 0deg 360deg)`,
          }}
        >
          <div className="flex h-[94px] w-[94px] flex-col items-center justify-center rounded-full bg-[#171717]">
            <span className="text-2xl font-bold text-white">
              {languages.length}
            </span>

            <span className="text-[11px] text-[#888]">
              Available
            </span>
          </div>
        </div>

        {/* Language List */}
        <div className="min-w-0 flex-1">
          {languages.map((language, index) => {
            const isSelected = selectedLanguage === language.value;

            return (
              <button
                key={language.value}
                onClick={() => setSelectedLanguage(language.value)}
                className={`flex w-full items-center justify-between gap-2 py-2.5 text-left transition-colors ${
                  index !== languages.length - 1
                    ? "border-b border-white/[0.08]"
                    : ""
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: language.color }}
                  />

                  <span
                    className={`truncate text-xs ${
                      isSelected
                        ? "font-semibold text-white"
                        : "text-[#999]"
                    }`}
                  >
                    {language.name}
                  </span>
                </span>

                <span
                  className={`text-[10px] font-semibold ${
                    isSelected ? "text-[#F0440B]" : "text-[#666]"
                  }`}
                >
                  {isSelected ? "Selected" : ""}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Start Learning */}
      <Link
        to={`/programming/${selectedLanguage}`}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F0440B] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#D83B09]"
      >
        <Code2 size={14} />
        Start Learning {selected?.name}
      </Link>
    </section>
  );
}