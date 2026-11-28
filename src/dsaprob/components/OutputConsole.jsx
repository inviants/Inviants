import {
  Terminal,
  ChevronDown,
  CheckCircle2,
  XCircle,
  LoaderCircle,
} from "lucide-react";

function OutputConsole({
  output = "",
  status = "idle",
  isOpen = true,
  setIsOpen,
}) {
  return (
    <div className="border-t border-white/10 bg-[#111827]">
      <button
        onClick={() => setIsOpen?.(!isOpen)}
        className="flex w-full items-center justify-between px-5 py-3"
      >
        <span className="flex items-center gap-2 text-xs font-semibold text-gray-300">
          <Terminal size={15} />
          Output Console
        </span>

        <ChevronDown
          size={15}
          className={`text-gray-400 transition ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-white/10 px-5 py-4">
          <div className="mb-3 flex items-center gap-2">
            {status === "accepted" && (
              <CheckCircle2 size={15} className="text-emerald-400" />
            )}

            {status === "error" && (
              <XCircle size={15} className="text-red-400" />
            )}

            {status === "running" && (
              <LoaderCircle
                size={15}
                className="animate-spin text-blue-400"
              />
            )}

            <span className="text-xs font-semibold text-gray-300">
              {status === "accepted"
                ? "Accepted"
                : status === "error"
                ? "Error"
                : status === "running"
                ? "Running..."
                : "Console Output"}
            </span>
          </div>

          <pre className="min-h-16 whitespace-pre-wrap font-mono text-xs leading-6 text-gray-300">
            {output || "Your output will appear here."}
          </pre>
        </div>
      )}
    </div>
  );
}

export default OutputConsole;