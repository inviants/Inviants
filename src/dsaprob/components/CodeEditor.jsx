import Editor from "@monaco-editor/react";
import { RotateCcw, Code2 } from "lucide-react";

const languageMap = {
  javascript: "javascript",
  python: "python",
  java: "java",
  cpp: "cpp",
};

function CodeEditor({
  code,
  setCode,
  language = "javascript",
  onReset,
}) {
  return (
    <div className="flex h-full min-h-[500px] flex-col overflow-hidden bg-[#111827]">

      {/* Toolbar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2 text-gray-300">
          <Code2 size={16} />
          <span className="text-xs font-semibold">
            {language.toUpperCase()}
          </span>
        </div>

        <button
          onClick={onReset}
          title="Reset Code"
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
        >
          <RotateCcw size={15} />
        </button>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1">
        <Editor
          height="500px"
          language={languageMap[language] || "javascript"}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            fontSize: 14,
            fontFamily: "JetBrains Mono, Consolas, monospace",
            minimap: { enabled: false },
            lineNumbers: "on",
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: "on",
            tabSize: 4,
            padding: {
              top: 18,
              bottom: 18,
            },
            cursorBlinking: "smooth",
            smoothScrolling: true,
            renderLineHighlight: "all",
            bracketPairColorization: {
              enabled: true,
            },
            suggestOnTriggerCharacters: true,
            quickSuggestions: true,
          }}
        />
      </div>

      <div className="border-t border-white/10 px-4 py-2">
        <p className="text-[10px] text-gray-500">
          INVIANTS CODE STUDIO · MONACO EDITOR
        </p>
      </div>
    </div>
  );
}

export default CodeEditor;