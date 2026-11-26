import type { ModelCall } from "./answer";

const BASE_URL = "https://generativelanguage.googleapis.com/v1beta";
const DEADLINE_MS = 9_000; // all attempts together; must fit inside Netlify's function limit
const HEDGE_DELAY_MS = 2_500; // if there is no answer by then, send another request
const FAST_RETRY_MS = 700; // after a failed request, try the next one this soon
const MAX_ATTEMPTS = 4;
// Gemini 3 may spend a few output tokens on thinking, so leave room for it.
const HEADROOM_TOKENS = 512;

type GeminiResponse = {
  candidates?: {
    content?: { parts?: { text?: unknown; thought?: unknown }[] };
  }[];
};

class GeminiError extends Error {
  retryable: boolean;
  constructor(message: string, retryable: boolean) {
    super(message);
    this.name = "GeminiError";
    this.retryable = retryable;
  }
}

// Overloaded (503), rate limited (429), timed out (408) and other server errors
// are worth retrying. Client errors such as 400 or 403 are not.
function isTransient(status: number): boolean {
  return status === 408 || status === 429 || status >= 500;
}

// One request. Errors only mention the status code so the key cannot end up in logs.
async function requestOnce(
  url: string,
  apiKey: string,
  body: string,
  signal: AbortSignal,
): Promise<string> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body,
      signal,
    });
  } catch {
    throw new GeminiError("Gemini request failed", true);
  }

  if (!res.ok) {
    throw new GeminiError(`Gemini returned ${res.status}`, isTransient(res.status));
  }

  let data: GeminiResponse;
  try {
    data = (await res.json()) as GeminiResponse;
  } catch {
    throw new GeminiError("Gemini sent unreadable data", true);
  }
  const parts = data.candidates?.[0]?.content?.parts ?? [];
  const text = parts
    .map((p) => (typeof p.text === "string" && p.thought !== true ? p.text : ""))
    .join("");
  if (!text) throw new GeminiError("Gemini sent no text", false);
  return text;
}

// Talks to the Gemini API. Some requests stall instead of failing, so if there
// is no answer after hedgeDelayMs a second request is sent WITHOUT cancelling the
// first (up to MAX_ATTEMPTS). The first good answer wins and the rest are
// cancelled. Everything stops at deadlineMs.
export function createGeminiCall(
  apiKey: string,
  model: string,
  hedgeDelayMs: number = HEDGE_DELAY_MS,
  deadlineMs: number = DEADLINE_MS,
): ModelCall {
  const url = `${BASE_URL}/models/${encodeURIComponent(model)}:generateContent`;

  return (system, user, maxTokens) => {
    const body = JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: {
        maxOutputTokens: maxTokens + HEADROOM_TOKENS,
        responseMimeType: "application/json",
      },
    });

    return new Promise<string>((resolve, reject) => {
      const controllers: AbortController[] = [];
      let launched = 0;
      let inFlight = 0;
      let done = false;
      let lastError: Error = new Error("Gemini timed out");
      let nextTimer: ReturnType<typeof setTimeout> | undefined;

      const deadlineTimer = setTimeout(() => finish(() => reject(lastError)), deadlineMs);

      function finish(settle: () => void) {
        if (done) return;
        done = true;
        clearTimeout(deadlineTimer);
        clearTimeout(nextTimer);
        for (const c of controllers) c.abort();
        settle();
      }

      function scheduleNext(delay: number) {
        clearTimeout(nextTimer);
        if (done || launched >= MAX_ATTEMPTS) return;
        nextTimer = setTimeout(launch, delay);
      }

      function launch() {
        if (done || launched >= MAX_ATTEMPTS) return;
        launched += 1;
        inFlight += 1;
        const controller = new AbortController();
        controllers.push(controller);

        requestOnce(url, apiKey, body, controller.signal).then(
          (text) => finish(() => resolve(text)),
          (err) => {
            if (done) return;
            inFlight -= 1;
            lastError = err instanceof Error ? err : new Error("Gemini request failed");
            if (err instanceof GeminiError && !err.retryable) {
              finish(() => reject(lastError));
              return;
            }
            if (launched < MAX_ATTEMPTS) scheduleNext(Math.min(FAST_RETRY_MS, hedgeDelayMs));
            else if (inFlight === 0) finish(() => reject(lastError));
          },
        );

        scheduleNext(hedgeDelayMs);
      }

      launch();
    });
  };
}