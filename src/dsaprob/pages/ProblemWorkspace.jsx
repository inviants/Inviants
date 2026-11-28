
import { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Play,
  Send,
  FileCode2,
  Clock3,
  Code2,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  XCircle,
  LogIn,
  RefreshCw,
} from "lucide-react";

import { useProblem } from "../hooks/useProblems";
import { executeCode } from "../services/judge0Service";

import ProblemDescription from "../components/ProblemDescription";
import CodeEditor from "../components/CodeEditor";
import LanguageSelector from "../components/LanguageSelector";
import OutputConsole from "../components/OutputConsole";

import { useAuth } from "../../context/AuthContext";
import { supabase } from "../../lib/supabase";

const languages = [
  "javascript",
  "python",
  "java",
  "cpp",
];

const fallbackCodes = {
  javascript: "// Write your JavaScript solution here",
  python: "# Write your Python solution here",
  java: "// Write your Java solution here",
  cpp: "// Write your C++ solution here",
};

function ProblemWorkspace() {
  const { slug } = useParams();
  const { problem, loading, error } = useProblem(slug);
  const { user } = useAuth();

  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(fallbackCodes.javascript);

  const [activeTab, setActiveTab] = useState("description");
  const [consoleOpen, setConsoleOpen] = useState(false);

  const [output, setOutput] = useState(
    "Your program output will appear here."
  );

  const [status, setStatus] = useState("idle");

  const [submissions, setSubmissions] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  const problemId = String(problem?.id ?? slug);

  // LOAD STARTER CODE
  useEffect(() => {
    if (!problem) return;

    const starterCode = problem.starterCode?.[language];

    setCode(starterCode || fallbackCodes[language]);
    setOutput("Your program output will appear here.");
    setStatus("idle");
  }, [problem, language]);

  // LANGUAGE CHANGE
  const handleLanguageChange = (newLanguage) => {
    const normalized = String(newLanguage)
      .trim()
      .toLowerCase();

    const aliases = {
      js: "javascript",
      "c++": "cpp",
    };

    const selectedLanguage =
      aliases[normalized] || normalized;

    if (!languages.includes(selectedLanguage)) {
      console.error("Unsupported language:", newLanguage);
      return;
    }

    setLanguage(selectedLanguage);
  };

  // RESET CODE
  const handleReset = () => {
    const starterCode = problem?.starterCode?.[language];

    setCode(starterCode || fallbackCodes[language]);

    setOutput("Code has been reset to the starter template.");
    setStatus("idle");
  };

  // FETCH SUBMISSION HISTORY
  const fetchSubmissions = useCallback(async () => {
    if (!user || !problem) {
      setSubmissions([]);
      return;
    }

    setHistoryLoading(true);
    setHistoryError("");

    const { data, error } = await supabase
      .from("submissions")
      .select("id, language, status, submitted_at, code")
      .eq("user_id", user.id)
      .eq("problem_id", problemId)
      .order("submitted_at", {
        ascending: false,
      });

    if (error) {
      console.error("Submission history error:", error);
      setHistoryError("Unable to load submission history.");
      setHistoryLoading(false);
      return;
    }

    setSubmissions(data || []);
    setHistoryLoading(false);
  }, [user?.id, problemId, !!problem]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions]);

  // SAVE SUBMISSION
  const saveSubmission = async (
    result,
    submittedCode,
    selectedLanguage
  ) => {
    if (!user) return null;

    const { data, error } = await supabase
      .from("submissions")
      .insert({
        user_id: user.id,
        problem_id: problemId,
        language: selectedLanguage,
        code: submittedCode,
        status: result.status || "Unknown",
      })
      .select("id, language, status, submitted_at, code")
      .single();

    if (error) {
      console.error("Submission save error:", error);
      setHistoryError(
        "Execution completed, but history could not be saved."
      );
      return null;
    }

    setSubmissions((previous) => [
      data,
      ...previous,
    ]);

    return data;
  };

  // EXECUTE CODE
  const runCode = async (submittedCode, selectedLanguage) => {
    const result = await executeCode({
      code: submittedCode,
      language: selectedLanguage,
      input: problem?.sampleInput || "",
    });

    const isAccepted = result.statusId === 3;

    let resultOutput = "";

    if (result.error) {
      resultOutput += result.error;
    }

    if (result.output) {
      resultOutput += resultOutput
        ? `\n\nOutput:\n${result.output}`
        : result.output;
    }

    if (!resultOutput.trim()) {
      resultOutput = isAccepted
        ? "Program executed successfully. No output."
        : result.status || "Execution failed.";
    }

    resultOutput += `\n\nStatus: ${result.status}`;

    if (result.time !== null && result.time !== undefined) {
      resultOutput += `\nExecution Time: ${result.time}s`;
    }

    if (result.memory !== null && result.memory !== undefined) {
      resultOutput += `\nMemory: ${result.memory} KB`;
    }

    return {
      result,
      isAccepted,
      resultOutput,
    };
  };

  // RUN CODE
  const handleRun = async () => {
    if (status === "running") return;

    if (!code.trim()) {
      setConsoleOpen(true);
      setStatus("error");
      setOutput("Please write some code first.");
      return;
    }

    try {
      setConsoleOpen(true);
      setStatus("running");
      setOutput("Compiling and executing your code...");

      const submittedCode = code;
      const selectedLanguage = language;

      const {
        result,
        isAccepted,
        resultOutput,
      } = await runCode(submittedCode, selectedLanguage);

      setStatus(isAccepted ? "accepted" : "error");
      setOutput(resultOutput);

      await saveSubmission(
        result,
        submittedCode,
        selectedLanguage
      );

    } catch (err) {
      console.error("Run error:", err);
      setStatus("error");
      setOutput(err.message || "Code execution failed.");
    }
  };

  // SUBMIT CODE AND MARK AS SOLVED
  const handleSubmit = async () => {
    if (status === "running") return;

    if (!code.trim()) {
      setConsoleOpen(true);
      setStatus("error");
      setOutput("Please write some code first.");
      return;
    }

    if (!user) {
      setConsoleOpen(true);
      setActiveTab("submissions");
      setStatus("error");
      setOutput("Please login to submit and save your solved problems.");
      return;
    }

    try {
      setConsoleOpen(true);
      setActiveTab("submissions");
      setStatus("running");
      setOutput("Submitting your solution...");

      const submittedCode = code;
      const selectedLanguage = language;

      const {
        result,
        isAccepted,
        resultOutput,
      } = await runCode(submittedCode, selectedLanguage);

      setStatus(isAccepted ? "accepted" : "error");
      setOutput(resultOutput);

      // Save submission history
      await saveSubmission(
        result,
        submittedCode,
        selectedLanguage
      );

      // Mark problem as solved
      if (isAccepted) {
        const { error: solvedError } = await supabase
          .from("user_solved_problems")
          .upsert(
            {
              user_id: user.id,
              problem_id: problemId,
            },
            {
              onConflict: "user_id,problem_id",
              ignoreDuplicates: true,
            }
          );

        if (solvedError) {
          console.error("Solved problem save error:", solvedError);

          setOutput(
            `${resultOutput}\n\nWarning: Submission accepted, but solved status could not be saved.`
          );
        } else {
          setOutput(
            `${resultOutput}\n\n🎉 Congratulations! Problem marked as Solved.`
          );
        }
      }

    } catch (err) {
      console.error("Submission error:", err);

      setStatus("error");
      setOutput(err.message || "Submission failed.");
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center bg-[#f8fafc]">
        <LoaderCircle
          size={32}
          className="animate-spin text-gray-500"
        />

        <p className="mt-4 text-sm text-gray-500">
          Loading problem...
        </p>
      </div>
    );
  }

  // PROBLEM NOT FOUND
  if (error || !problem) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] flex-col items-center justify-center bg-[#f8fafc] px-5 text-center">

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
          <AlertCircle size={27} />
        </div>

        <h2 className="mt-5 text-xl font-bold text-gray-900">
          Problem not found
        </h2>

        <p className="mt-2 max-w-md text-sm text-gray-500">
          {error || "This problem does not exist or is not published."}
        </p>

        <Link
          to="/code-studio/problems"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-700"
        >
          <ArrowLeft size={16} />
          Back to Problems
        </Link>

      </div>
    );
  }

  // MAIN WORKSPACE
  return (
    <div className="flex min-h-[calc(100vh-64px)] flex-col bg-[#f8fafc]">

      {/* WORKSPACE HEADER */}

      <header className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-white px-4 py-3 sm:px-6">

        <div className="flex min-w-0 items-center gap-3">

          <Link
            to="/code-studio/problems"
            className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
          >
            <ArrowLeft size={18} />
          </Link>

          <div className="min-w-0">

            <h1 className="truncate text-sm font-bold text-gray-900">
              {problem.title}
            </h1>

            <p className="mt-0.5 text-xs text-gray-400">
              INVIANTS Code Studio / Workspace
            </p>

          </div>
        </div>

        <div className="flex items-center gap-2">

          {/* RUN */}

          <button
            onClick={handleRun}
            disabled={status === "running"}
            className="flex items-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "running" ? (
              <LoaderCircle
                size={14}
                className="animate-spin"
              />
            ) : (
              <Play size={14} />
            )}

            {status === "running" ? "Running..." : "Run"}
          </button>

          {/* SUBMIT */}

          <button
            onClick={handleSubmit}
            disabled={status === "running"}
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "running" ? (
              <LoaderCircle
                size={14}
                className="animate-spin"
              />
            ) : (
              <Send size={14} />
            )}

            {status === "running" ? "Submitting..." : "Submit"}
          </button>

        </div>
      </header>

      {/* MAIN WORKSPACE */}

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-2">

        {/* PROBLEM DESCRIPTION */}

        <section className="min-h-[650px] border-r border-gray-200 bg-white">

          {/* TABS */}

          <div className="flex items-center gap-6 border-b border-gray-200 px-5">

            <button
              onClick={() => setActiveTab("description")}
              className={`flex items-center gap-2 border-b-2 py-4 text-sm font-semibold transition ${
                activeTab === "description"
                  ? "border-gray-900 text-gray-900"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              <FileCode2 size={16} />
              Description
            </button>

            <button
              onClick={() => setActiveTab("submissions")}
              className={`flex items-center gap-2 border-b-2 py-4 text-sm font-semibold transition ${
                activeTab === "submissions"
                  ? "border-gray-900 text-gray-900"
                  : "border-transparent text-gray-400 hover:text-gray-700"
              }`}
            >
              <Clock3 size={16} />
              Submissions

              {user && submissions.length > 0 && (
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px]">
                  {submissions.length}
                </span>
              )}

            </button>

          </div>

          {/* TAB CONTENT */}

          {activeTab === "description" ? (

            <ProblemDescription problem={problem} />

          ) : (

            <div className="p-5">

              {!user ? (

                <div className="flex flex-col items-center justify-center py-16 text-center">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
                    <LogIn size={25} />
                  </div>

                  <h3 className="mt-4 font-semibold text-gray-800">
                    Login Required
                  </h3>

                  <p className="mt-2 max-w-xs text-sm text-gray-400">
                    Login to save and view your submission history.
                  </p>

                  <Link
                    to="/code-studio/login"
                    className="mt-5 rounded-lg bg-gray-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-gray-700"
                  >
                    Login to Continue
                  </Link>

                </div>

              ) : historyLoading ? (

                <div className="flex justify-center py-16">
                  <LoaderCircle
                    size={25}
                    className="animate-spin text-gray-400"
                  />
                </div>

              ) : historyError && submissions.length === 0 ? (

                <div className="py-12 text-center">

                  <AlertCircle
                    size={30}
                    className="mx-auto text-red-400"
                  />

                  <p className="mt-3 text-sm text-red-500">
                    {historyError}
                  </p>

                  <button
                    onClick={fetchSubmissions}
                    className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-black"
                  >
                    <RefreshCw size={13} />
                    Try Again
                  </button>

                </div>

              ) : submissions.length === 0 ? (

                <div className="flex flex-col items-center justify-center py-16 text-center">

                  <FileCode2
                    size={35}
                    className="text-gray-300"
                  />

                  <h3 className="mt-4 font-semibold text-gray-800">
                    No submissions yet
                  </h3>

                  <p className="mt-2 max-w-xs text-sm text-gray-400">
                    Submit your code to create your first submission record.
                  </p>

                </div>

              ) : (

                <div className="space-y-3">

                  {historyError && (
                    <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-500">
                      {historyError}
                    </p>
                  )}

                  {submissions.map((submission) => {

                    const accepted =
                      submission.status === "Accepted";

                    return (
                      <div
                        key={submission.id}
                        className="rounded-xl border border-gray-200 bg-white p-4 transition hover:border-gray-300"
                      >

                        <div className="flex items-center justify-between gap-3">

                          <div className="flex items-center gap-3">

                            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                              accepted
                                ? "bg-green-50 text-green-600"
                                : "bg-red-50 text-red-500"
                            }`}>
                              {accepted ? (
                                <CheckCircle2 size={18} />
                              ) : (
                                <XCircle size={18} />
                              )}
                            </div>

                            <div>

                              <p className="text-sm font-bold text-gray-800">
                                {submission.language.toUpperCase()}
                              </p>

                              <p className="mt-1 text-[11px] text-gray-400">
                                {new Date(
                                  submission.submitted_at
                                ).toLocaleString()}
                              </p>

                            </div>

                          </div>

                          <span className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                            accepted
                              ? "bg-green-50 text-green-600"
                              : "bg-red-50 text-red-500"
                          }`}>
                            {submission.status}
                          </span>

                        </div>

                        <details className="mt-4">

                          <summary className="cursor-pointer text-xs font-semibold text-gray-500 transition hover:text-gray-900">
                            View Submitted Code
                          </summary>

                          <pre className="mt-3 max-h-64 overflow-auto rounded-lg bg-[#111827] p-4 text-xs leading-6 text-green-300">
                            {submission.code}
                          </pre>

                        </details>

                      </div>
                    );
                  })}

                </div>

              )}

            </div>

          )}

        </section>

        {/* CODE EDITOR */}

        <section className="flex min-h-[650px] flex-col bg-[#111827]">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">

            <div className="flex items-center gap-2 text-sm text-gray-300">

              <Code2 size={16} />

              <span className="font-medium">
                Code Editor
              </span>

            </div>

            <LanguageSelector
              language={language}
              setLanguage={handleLanguageChange}
            />

          </div>

          <div className="min-h-[460px] flex-1">

            <CodeEditor
              code={code}
              setCode={setCode}
              language={language}
              onReset={handleReset}
            />

          </div>

          <OutputConsole
            output={output}
            status={status}
            isOpen={consoleOpen}
            setIsOpen={setConsoleOpen}
          />

        </section>

      </div>
    </div>
  );
}

export default ProblemWorkspace;