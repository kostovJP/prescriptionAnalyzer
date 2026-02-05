import { LanguageSelector } from "../LanguageSelector";

interface HeaderProps {
  language: string;
  onLanguageChange: (lang: string) => void;
  chatId: string;
  onChatIdChange: (id: string) => void;
}

export default function Header({
  language,
  onLanguageChange,
  chatId,
  onChatIdChange,
}: HeaderProps) {
  return (
    <header className="text-center mb-10" role="banner">
      <div className="flex items-center justify-center mb-4">
        <h1 className="sm:text-4xl text-2xl font-bold text-gray-800">
          Blood Report <span className="text-blue-600">Parser</span>
        </h1>
      </div>
      <p
        className="sm:text-lg text-sm text-gray-600 max-w-2xl mx-auto antialiased mb-6"
        role="doc-subtitle"
      >
        Turn messy blood reports into clean, structured data instantly. No more
        manual data entry or formatting headaches!
      </p>
      <div
        className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-8"
        role="form"
        aria-label="User preferences form"
      >
        <div
          className="flex items-center"
          role="group"
          aria-label="Language selection"
        >
          <LanguageSelector onLanguageChange={onLanguageChange} />
        </div>
        <div
          className="flex items-center"
          role="group"
          aria-label="Telegram integration"
        >
          <div className="w-full max-w-xs">
            <label
              htmlFor="chatId"
              className="block text-sm font-medium text-gray-600 mb-2"
            >
              Telegram Integration
            </label>
            <input
              id="chatId"
              type="text"
              value={chatId}
              onChange={(e) => onChatIdChange(e.target.value)}
              placeholder="Enter Chat ID…"
              className="block w-full border border-dashed border-gray-300 rounded-lg px-15.5 sm:px-4 py-1.5 mb-1.5 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none"
              aria-describedby="chatIdHelp"
              autoComplete="off"
              name="chatId"
            />
            <p id="chatIdHelp" className="mt-1 text-xs text-gray-500">
              Enter your Telegram Chat ID to receive reports
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
