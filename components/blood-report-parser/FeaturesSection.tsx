export default function FeaturesSection() {
  return (
    <section
      className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
      role="region"
      aria-labelledby="features-title"
    >
      <h2 id="features-title" className="sr-only">
        Key Features
      </h2>
      <div
        className="bg-white p-6  shadow border border-dashed border-neutral-300"
        role="article"
      >
        <div
          className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="font-semibold text-lg text-gray-800 mb-2">
          Easy Upload
        </h3>
        <p className="text-gray-600">
          Simply upload an image of your blood report to get started with our AI
          analysis.
        </p>
      </div>
      <div
        className="bg-white p-6  shadow border border-dashed border-neutral-300"
        role="article"
      >
        <div
          className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="font-semibold text-lg text-gray-800 mb-2">
          Clear Analysis
        </h3>
        <p className="text-gray-600">
          Our AI interprets complex blood test values and presents them in
          easy-to-understand explanations.
        </p>
      </div>
      <div
        className="bg-white p-6  shadow border border-dashed border-neutral-300"
        role="article"
      >
        <div
          className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4"
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-purple-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4 4 0 003 15z"
            />
          </svg>
        </div>
        <h3 className="font-semibold text-lg text-gray-800 mb-2">
          Multi-Language
        </h3>
        <p className="text-gray-600">
          Get your blood report explained in your preferred language for better
          understanding.
        </p>
      </div>
    </section>
  );
}
