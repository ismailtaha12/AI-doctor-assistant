"use client";

import { useState, FormEvent, useEffect, useRef } from "react";
import { useAuth } from "@clerk/nextjs";
import DatePicker from "react-datepicker";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import { fetchEventSource } from "@microsoft/fetch-event-source";
import { Show, PricingTable, UserButton } from "@clerk/nextjs";

function ConsultationForm() {
  const { getToken } = useAuth();

  const [patientName, setPatientName] = useState("");
  const [visitDate, setVisitDate] = useState<Date | null>(new Date());
  const [notes, setNotes] = useState("");

  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  // Voice
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    setSpeechSupported(!!SpeechRecognition);

    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  function startListening() {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Voice dictation is not supported in this browser. Try Chrome or Edge.",
      );
      return;
    }

    setVoiceError("");

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;

        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        }
      }

      if (finalTranscript.trim()) {
        setNotes((prev) => {
          const separator = prev.length > 0 && !prev.endsWith(" ") ? " " : "";

          return prev + separator + finalTranscript.trim() + " ";
        });
      }
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);

      setIsListening(false);

      if (event.error === "not-allowed") {
        setVoiceError(
          "Microphone access was blocked. Allow microphone access in your browser settings.",
        );
      } else if (event.error === "no-speech") {
        setVoiceError("No speech was detected. Try speaking again.");
      } else {
        setVoiceError("Voice dictation stopped. Please try again.");
      }
    };

    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    recognition.start();
  }

  function stopListening() {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setIsListening(false);
  }

  function toggleVoiceInput() {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!patientName.trim() || !notes.trim()) return;

    setOutput("");
    setLoading(true);

    try {
      const jwt = await getToken();

      if (!jwt) {
        setOutput("Authentication required.");
        setLoading(false);
        return;
      }

      const controller = new AbortController();
      let buffer = "";

      await fetchEventSource("http://127.0.0.1:8000/api", {
        signal: controller.signal,
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${jwt}`,
        },

        body: JSON.stringify({
          patient_name: patientName,
          date_of_visit: visitDate ? visitDate.toISOString().slice(0, 10) : "",
          notes,
        }),

        onmessage(ev) {
          buffer += ev.data;
          setOutput(buffer);
        },

        onclose() {
          setLoading(false);
        },

        onerror(err) {
          console.error("SSE error:", err);

          controller.abort();
          setLoading(false);

          setOutput(
            "Unable to generate the consultation summary. Please try again.",
          );
        },
      });
    } catch (error) {
      console.error("Request failed:", error);

      setOutput("Something went wrong while generating the documentation.");

      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-slate-900">
      {/* Header */}
      <header className="h-16 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
              M
            </div>

            <div>
              <div className="text-[15px] font-semibold tracking-tight">
                MediNotes Pro
              </div>

              <div className="text-[11px] text-slate-500">
                Clinical documentation
              </div>
            </div>
          </div>

          <UserButton showName />
        </div>
      </header>

      {/* Main workspace */}
      <main className="mx-auto max-w-[1400px] px-6 py-5">
        {/* Top bar */}
        <div className="mb-4 flex items-end justify-between">
          <div>
            <div className="mb-1 text-[11px] font-semibold tracking-[0.14em] text-blue-600">
              NEW CONSULTATION
            </div>

            <h1 className="text-2xl font-semibold tracking-tight">
              Consultation notes
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Enter or dictate your notes, then generate a draft for review.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-500 md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Secure workspace
          </div>
        </div>

        {/* Workspace */}
        <div className="grid min-h-[calc(100vh-135px)] grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_390px]">
          {/* LEFT */}
          <form
            onSubmit={handleSubmit}
            className="flex min-h-0 flex-col rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
          >
            {/* Patient row */}
            <div className="border-b border-slate-200 px-5 py-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="patient"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Patient name
                  </label>

                  <input
                    id="patient"
                    type="text"
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Enter patient name"
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="date"
                    className="mb-1.5 block text-xs font-semibold text-slate-600"
                  >
                    Date of visit
                  </label>

                  <DatePicker
                    id="date"
                    selected={visitDate}
                    onChange={(date: Date | null) => setVisitDate(date)}
                    dateFormat="yyyy-MM-dd"
                    placeholderText="Select date"
                    required
                    className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="flex min-h-0 flex-1 flex-col px-5 py-4">
              <div className="mb-2 flex items-center justify-between">
                <div>
                  <label
                    htmlFor="notes"
                    className="text-sm font-semibold text-slate-800"
                  >
                    Consultation notes
                  </label>

                  <p className="mt-0.5 text-xs text-slate-400">
                    Type your notes or dictate them naturally.
                  </p>
                </div>

                <span className="text-xs tabular-nums text-slate-400">
                  {notes.length} characters
                </span>
              </div>

              <div className="relative min-h-0 flex-1">
                <textarea
                  id="notes"
                  required
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    "Describe the patient's symptoms, history, findings, assessment, and plan..."
                  }
                  className="h-full min-h-[300px] w-full resize-none rounded-xl border border-slate-300 bg-slate-50/40 px-4 py-4 pb-16 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                />

                {/* Voice control */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {isListening ? (
                      <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-medium text-red-600 shadow-sm">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-70" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                        </span>
                        Listening
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={toggleVoiceInput}
                        disabled={!speechSupported}
                        className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                          <path d="M12 19v3" />
                          <path d="M8 22h8" />
                        </svg>
                        Dictate
                      </button>
                    )}

                    {isListening && (
                      <button
                        type="button"
                        onClick={stopListening}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
                      >
                        Stop
                      </button>
                    )}
                  </div>

                  {isListening && (
                    <span className="hidden text-[11px] text-slate-400 sm:block">
                      Speak naturally — your words will appear here
                    </span>
                  )}
                </div>
              </div>

              {/* Voice error */}
              {voiceError && (
                <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-700">
                  {voiceError}
                </div>
              )}

              {/* Bottom action */}
              <div className="mt-3 flex items-center justify-between gap-4">
                <p className="hidden text-[11px] leading-4 text-slate-400 sm:block">
                  AI-generated documentation should be reviewed before clinical
                  use.
                </p>

                <button
                  type="submit"
                  disabled={loading || !patientName.trim() || !notes.trim()}
                  className="ml-auto flex h-11 min-w-[190px] items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Generating...
                    </span>
                  ) : (
                    "Generate documentation"
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* RIGHT */}
          <aside className="flex min-h-0 flex-col gap-4">
            {/* AI output */}
            <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
              <div className="border-b border-slate-200 px-5 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.12em] text-blue-600">
                      AI OUTPUT
                    </div>

                    <h2 className="mt-1 text-sm font-semibold text-slate-900">
                      Generated documentation
                    </h2>
                  </div>

                  {loading && (
                    <div className="flex items-center gap-2 text-xs text-blue-600">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
                      Generating
                    </div>
                  )}
                </div>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
                {!output && !loading ? (
                  <div className="flex h-full min-h-[280px] items-center justify-center text-center">
                    <div className="max-w-[240px]">
                      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.7"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                          <path d="M14 2v6h6" />
                          <path d="M8 13h8" />
                          <path d="M8 17h6" />
                        </svg>
                      </div>

                      <p className="text-sm font-medium text-slate-700">
                        Documentation will appear here
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        Add your consultation notes and generate a draft for
                        review.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="prose prose-sm prose-slate max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm, remarkBreaks]}>
                      {output}
                    </ReactMarkdown>
                  </div>
                )}
              </div>

              {output && (
                <div className="border-t border-slate-200 px-5 py-3">
                  <p className="text-[10px] leading-4 text-slate-400">
                    AI-generated content is a draft. Review carefully before
                    using it in clinical documentation or patient communication.
                  </p>
                </div>
              )}
            </div>

            {/* Compact workflow */}
            <div className="rounded-xl border border-slate-200 bg-white px-5 py-4">
              <div className="mb-3 text-[11px] font-semibold tracking-[0.12em] text-slate-500">
                WORKFLOW
              </div>

              <div className="flex items-center gap-2 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600">
                    1
                  </span>
                  <span className="font-medium text-slate-700">Notes</span>
                </div>

                <span className="text-slate-300">→</span>

                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600">
                    2
                  </span>
                  <span className="font-medium text-slate-700">AI draft</span>
                </div>

                <span className="text-slate-300">→</span>

                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-[10px] font-bold text-emerald-600">
                    3
                  </span>
                  <span className="font-medium text-slate-700">Review</span>
                </div>
              </div>
            </div>

            {/* Voice status */}
            <div
              className={`rounded-xl border px-4 py-3 ${
                isListening
                  ? "border-red-200 bg-red-50"
                  : "border-blue-100 bg-blue-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                    isListening
                      ? "bg-white text-red-600"
                      : "bg-white text-blue-600"
                  }`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <path d="M12 19v3" />
                  </svg>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-800">
                    {isListening
                      ? "Voice dictation is active"
                      : "Voice dictation"}
                  </p>

                  <p className="mt-0.5 text-[11px] leading-4 text-slate-500">
                    {isListening
                      ? "Speak naturally. Your transcript will appear in the notes."
                      : speechSupported
                        ? "Use your microphone to dictate consultation notes."
                        : "Use Chrome or Edge for voice dictation."}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default function Product() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Show
        when={{ plan: "premium_subscription" }}
        fallback={
          <div className="min-h-screen bg-slate-50">
            <header className="h-16 border-b border-slate-200 bg-white">
              <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                    M
                  </div>

                  <div>
                    <h1 className="text-sm font-semibold text-slate-900">
                      MediNotes Pro
                    </h1>

                    <p className="text-[11px] text-slate-500">
                      Clinical documentation
                    </p>
                  </div>
                </div>

                <UserButton showName />
              </div>
            </header>

            <section className="flex min-h-[calc(100vh-64px)] items-center justify-center px-6 py-10">
              <div className="w-full max-w-5xl">
                <div className="mb-8 text-center">
                  <div className="mb-2 text-[11px] font-semibold tracking-[0.15em] text-blue-600">
                    MEDINOTES PRO
                  </div>

                  <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
                    Choose your plan
                  </h2>

                  <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">
                    Select a subscription to access the consultation
                    documentation workflow.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
                  <PricingTable />
                </div>
              </div>
            </section>
          </div>
        }
      >
        <ConsultationForm />
      </Show>
    </main>
  );
}
