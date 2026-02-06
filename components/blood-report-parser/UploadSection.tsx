import { useRef } from "react";

interface UploadSectionProps {
  isLoading: boolean;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  error: string | null;
}

export default function UploadSection({
  isLoading,
  onFileUpload,
  error,
}: UploadSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <section
      className="bg-white  shadow-lg border border-dashed border-neutral-300 p-8 mb-10 transition-all duration-300 hover:shadow-xl"
      role="region"
      aria-labelledby="upload-title"
    >
      <div className="flex flex-col items-center">
        <div className="w-full max-w-md mb-6">
          <div className="text-center mb-4">
            <h2
              id="upload-title"
              className="text-xl font-semibold text-gray-800 mb-2"
            >
              Upload Blood Report
            </h2>
            <p className="text-gray-600 text-sm">
              Upload a clear image of your blood report to get started
            </p>
          </div>
          <div
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center transition-colors hover:border-blue-400 bg-gray-50 hover:bg-blue-50 cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Upload blood report image by clicking or pressing enter"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 mx-auto text-gray-400 mb-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*, application/pdf"
              onChange={onFileUpload}
              disabled={isLoading}
              className="hidden"
              aria-label="Upload blood report image/pdf"
              name="blood-report-upload"
            />
            <button
              onClick={(e) => {
                e.stopPropagation(); // Prevent triggering parent div click handler
                fileInputRef.current?.click();
              }}
              disabled={isLoading}
              className={`px-6 py-3 rounded-lg font-medium ${
                isLoading
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                  : "bg-blue-600 text-white active:bg-blue-800 focus:ring-2 focus:ring-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
              } transition-colors`}
              aria-disabled={isLoading}
            >
              {isLoading ? "Processing…" : "Choose File"}
            </button>
            <p className="mt-3 text-xs text-gray-500">Supports JPG, PNG etc.</p>
          </div>
        </div>

        {isLoading && (
          <div
            className="flex items-center justify-center mt-4 w-full"
            role="status"
            aria-live="polite"
          >
            <div
              className="flex items-center space-x-2 text-blue-600"
              aria-label="Processing your blood report"
            >
              <svg
                className="motion-safe:animate-spin h-5 w-5 text-blue-600"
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
              <span>Analyzing your blood report…</span>
            </div>
          </div>
        )}

        {error && (
          <div
            className="mt-6 w-full max-w-md p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg"
            role="alert"
            aria-live="assertive"
          >
            <div className="flex items-start">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-2 mt-0.5 text-red-500 flex-shrink-0"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
              <div>{error}</div>
            </div>
            <div className="mt-2 text-sm text-red-600">
              <p>Please upload a supported image or PDF file and try again.</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
