import {
  BookOpen,
  FileText,
  Lightbulb,
} from "lucide-react";

function ProblemDescription({ problem }) {
  if (!problem) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
        <BookOpen size={30} className="mx-auto text-gray-300" />
        <p className="mt-3 text-sm text-gray-500">
          Problem details are not available.
        </p>
      </div>
    );
  }

  const sections = [
    {
      title: "Input Format",
      content: problem.inputFormat,
      icon: FileText,
    },
    {
      title: "Output Format",
      content: problem.outputFormat,
      icon: FileText,
    },
    {
      title: "Constraints",
      content: problem.constraints,
      icon: Lightbulb,
    },
  ];

  return (
    <div className="space-y-7 bg-white p-6">
      {/* Header */}
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              problem.difficulty === "Easy"
                ? "bg-emerald-50 text-emerald-700"
                : problem.difficulty === "Medium"
                ? "bg-orange-50 text-orange-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {problem.difficulty}
          </span>

          <span className="text-xs text-gray-400">
            {problem.topic}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">
          {problem.title}
        </h1>

        <p className="mt-3 text-xs text-gray-400">
          {problem.tags}
        </p>
      </div>

      {/* Description */}
      <section>
        <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900">
          <BookOpen size={17} />
          Problem Description
        </h2>

        <div className="whitespace-pre-wrap text-sm leading-7 text-gray-600">
          {problem.description}
        </div>
      </section>

      {/* Input / Output / Constraints */}
      {sections.map((section) => {
        const Icon = section.icon;

        if (!section.content) return null;

        return (
          <section key={section.title}>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-gray-900">
              <Icon size={17} />
              {section.title}
            </h2>

            <div className="whitespace-pre-wrap rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-600">
              {section.content}
            </div>
          </section>
        );
      })}

      {/* Sample */}
      {(problem.sampleInput || problem.sampleOutput) && (
        <section>
          <h2 className="mb-3 text-sm font-bold text-gray-900">
            Sample Test Case
          </h2>

          <div className="space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
            {problem.sampleInput && (
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Input
                </p>
                <pre className="whitespace-pre-wrap text-sm text-gray-700">
                  {problem.sampleInput}
                </pre>
              </div>
            )}

            {problem.sampleOutput && (
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Output
                </p>
                <pre className="whitespace-pre-wrap text-sm text-gray-700">
                  {problem.sampleOutput}
                </pre>
              </div>
            )}

            {problem.sampleExplanation && (
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Explanation
                </p>
                <p className="whitespace-pre-wrap text-sm leading-6 text-gray-600">
                  {problem.sampleExplanation}
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProblemDescription;