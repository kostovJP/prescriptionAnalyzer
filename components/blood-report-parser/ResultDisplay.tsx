import { useRef } from "react";
import { TextEffect } from "@/components/motion-primitives/text-effect";

interface ResultDisplayProps {
  summary: string | null;
  isSpeaking: boolean;
  onSpeakSummary: () => void;
}

export default function ResultDisplay({
  summary,
  isSpeaking,
  onSpeakSummary,
}: ResultDisplayProps) {
  const speechButtonRef = useRef<HTMLButtonElement>(null);

  if (!summary) return null;

  return (
    <section
      className="bg-white  shadow-lg border border-dashed border-neutral-300 p-8 mb-10 transition-all duration-300"
      role="region"
      aria-labelledby="analysis-title"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b border-gray-200">
        <h2
          id="analysis-title"
          className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0"
        >
          Blood Report Analysis
        </h2>
        <button
          ref={speechButtonRef}
          onClick={onSpeakSummary}
          disabled={isSpeaking}
          className={`px-5 py-2.5 rounded-lg font-medium flex items-center ${
            isSpeaking
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-blue-600 text-white active:bg-blue-800 focus:ring-2 focus:ring-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
          } transition-colors`}
          aria-label={
            isSpeaking
              ? "Converting report to speech…"
              : "Listen to report analysis"
          }
          aria-describedby="analysis-title"
        >
          {isSpeaking ? (
            <span className="flex items-center">
              <svg
                className="motion-safe:animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              Converting Report to Speech…
            </span>
          ) : (
            <span className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
                  clipRule="evenodd"
                />
              </svg>
              Listen to Report Analysis
            </span>
          )}
        </button>
      </div>
      <div className="prose prose-blue max-w-none">
        <TextEffect
          per="line"
          as="p"
          preset="blur"
          className="whitespace-pre-wrap text-gray-600 text-lg leading-relaxed"
          aria-label="Blood report analysis content"
        >
          {summary}
        </TextEffect>
      </div>
    </section>
  );
}
