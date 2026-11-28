const JUDGE0_API = "https://ce.judge0.com";

const LANGUAGE_IDS = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
};

const LANGUAGE_ALIASES = {
  js: "javascript",
  "c++": "cpp",
};

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function executeCode({
  code,
  language,
  input = "",
}) {
  const normalizedLanguage = String(language)
    .trim()
    .toLowerCase();

  const selectedLanguage =
    LANGUAGE_ALIASES[normalizedLanguage] ||
    normalizedLanguage;

  const languageId = LANGUAGE_IDS[selectedLanguage];

  if (!languageId) {
    throw new Error(`Unsupported language: ${language}`);
  }

  if (!code?.trim()) {
    throw new Error("Please write some code first.");
  }

  // Create submission
  const response = await fetch(
    `${JUDGE0_API}/submissions?base64_encoded=false&wait=false`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source_code: code,
        language_id: languageId,
        stdin: input,
        cpu_time_limit: 5,
        wall_time_limit: 10,
        memory_limit: 128000,
      }),
    }
  );

  const submission = await response.json();

  if (!response.ok || !submission.token) {
    throw new Error(
      submission.message ||
      submission.error ||
      "Unable to create submission."
    );
  }

  // Poll execution result
  for (let attempt = 0; attempt < 30; attempt++) {
    await sleep(1000);

    const resultResponse = await fetch(
      `${JUDGE0_API}/submissions/${submission.token}?base64_encoded=false`
    );

    const result = await resultResponse.json();

    if (!resultResponse.ok) {
      throw new Error(
        result.message ||
        result.error ||
        "Unable to fetch execution result."
      );
    }

    const statusId = result.status?.id;

    // 1 = In Queue, 2 = Processing
    if (statusId > 2) {
      return {
        output: result.stdout || "",
        error:
          result.compile_output ||
          result.stderr ||
          result.message ||
          "",
        status: result.status?.description || "Unknown",
        statusId,
        time: result.time,
        memory: result.memory,
      };
    }
  }

  throw new Error(
    "Execution timed out. Please try again."
  );
}