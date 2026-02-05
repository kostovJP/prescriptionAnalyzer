import React from "react";
import Header from "./Header";
import UploadSection from "./UploadSection";
import ResultDisplay from "./ResultDisplay";
import FeaturesSection from "./FeaturesSection";
import Footer from "./Footer";

// Individual exports
export { default as Header } from "./Header";
export { default as UploadSection } from "./UploadSection";
export { default as ResultDisplay } from "./ResultDisplay";
export { default as FeaturesSection } from "./FeaturesSection";
export { default as Footer } from "./Footer";

// Main BloodReportParser component that combines all parts
import { ReactNode } from "react";

interface BloodReportParserProps {
  children?: ReactNode;
  language: string;
  onLanguageChange: (lang: string) => void;
  chatId: string;
  onChatIdChange: (id: string) => void;
  isLoading: boolean;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error: string | null;
  summary: string | null;
  isSpeaking: boolean;
  onSpeakSummary: () => void;
  isSending?: boolean;
}

const BloodReportParser = ({
  children,
  language,
  onLanguageChange,
  chatId,
  onChatIdChange,
  isLoading,
  onFileUpload,
  error,
  summary,
  isSpeaking,
  onSpeakSummary,
  isSending = false,
}: BloodReportParserProps) => {
  return (
    <main
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8"
      role="main"
    >
      <div className="max-w-5xl mx-auto">
        <Header
          language={language}
          onLanguageChange={onLanguageChange}
          chatId={chatId}
          onChatIdChange={onChatIdChange}
        />
        <UploadSection
          isLoading={isLoading}
          onFileUpload={onFileUpload}
          error={error}
        />
        {isSending && (
          <div
            className="flex items-center justify-center mt-4 text-sm text-blue-600 w-full max-w-5xl mx-auto"
            role="status"
            aria-live="polite"
          >
            <svg
              className="animate-pulse mr-2 h-4 w-4 text-blue-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
            Sending to your Telegram…
          </div>
        )}
        {children}
        <ResultDisplay
          summary={summary}
          isSpeaking={isSpeaking}
          onSpeakSummary={onSpeakSummary}
        />
        <FeaturesSection />
        <Footer />
      </div>
    </main>
  );
};

export default BloodReportParser;
