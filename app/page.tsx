"use client";

import { useEffect, useRef, useState } from "react";
import { LanguageSelector } from "@/components/LanguageSelector";

export default function Home() {
  const [description, setDescription] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>("Hindi");
  const [chatId, setChatId] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const speechButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem("demo_chat_id");
    if (saved) setChatId(saved);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem("demo_chat_id", chatId);
  }, [chatId]);

  const sendSummaryIfNeeded = async (text: string) => {
    if (!chatId.trim()) return;

    try {
      setIsSending(true);
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId: chatId.trim(), text }),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Failed to send summary");
      }
    } catch (err) {
      console.error("Error sending summary:", err);
      setError(
        "Summary generated, but Telegram send failed. Please try again."
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);
    setDescription(null);
    setSummary(null);

    try {
      // Disable file input during processing
      if (fileInputRef.current) {
        fileInputRef.current.disabled = true;
      }

      // Function to wait for Puter SDK to be available
      const waitForPuterSDK = (): Promise<any> => {
        return new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error("Puter SDK not loaded within timeout period"));
          }, 10000); // 10 second timeout

          const checkPuter = () => {
            if (window.puter) {
              clearTimeout(timeout);
              resolve(window.puter);
            } else {
              setTimeout(checkPuter, 100); // Check every 100ms
            }
          };

          checkPuter();
        });
      };

      // Wait for the Puter SDK to be available
      const puterSDK = await waitForPuterSDK();

      // Extract text from image using img2txt
      const extractedText = await puterSDK.ai.img2txt(file);

      // Generate a summary of the extracted text
      const summaryResponse = await puterSDK.ai.chat(
        `Output should be in ${language}, The user is a senior citizen who is having a hard time understanding the prescription. Explain it in a very simple, short manner like a caring guardian teaching their grandchild please make it sound sweet like a human and dont use ai generated style texts and sentences . Use simple words, speak as if you're a loving family member explaining medicine to someone you care about deeply. Only provide information if the extracted text appears to be from a medical prescription. If it's not a valid prescription, respond with "This is not a valid prescription" also dont say anything outside the prescription dont even ask the user anything because youre now giving answers for a user application (dont write beginning and ending at all like for eg : Sweet and simple, here’s what your paper says, in easy words:
      and If anything on the list is unclear, please show this to your doctor or pharmacist so they can confirm the exact daily amounts.): ${extractedText}`
      );

      // Extract the summary from the response
      const extractText = (response: any) => {
        if (!response || typeof response !== "object")
          return "No response received.";
        const maybe = response as { message?: { content?: any } };
        const content = maybe.message?.content;
        if (typeof content === "string") return content;
        if (Array.isArray(content)) {
          const first = content.find((part) => typeof part === "string");
          if (typeof first === "string") return first;
        }
        return JSON.stringify(content ?? response, null, 2);
      };

      const summaryText = extractText(summaryResponse);
      setDescription(extractedText);
      setSummary(summaryText);
      await sendSummaryIfNeeded(summaryText);
    } catch (err) {
      console.error("Error processing uploaded image:", err);
      setError("Failed to process uploaded image. Please try again.");
    } finally {
      setIsLoading(false);
      if (fileInputRef.current) {
        fileInputRef.current.disabled = false;
        fileInputRef.current.value = ""; // Reset input
      }
    }
  };

  const handleSpeakSummary = async () => {
    if (!summary) return;

    try {
      setIsSpeaking(true);

      // Wait for Puter SDK to be available
      const waitForPuterSDK = (): Promise<any> => {
        return new Promise((resolve, reject) => {
          const timeout = setTimeout(() => {
            reject(new Error("Puter SDK not loaded within timeout period"));
          }, 10000); // 10 second timeout

          const checkPuter = () => {
            if (window.puter) {
              clearTimeout(timeout);
              resolve(window.puter);
            } else {
              setTimeout(checkPuter, 100); // Check every 100ms
            }
          };

          checkPuter();
        });
      };

      // Wait for the Puter SDK to be available
      const puterSDK = await waitForPuterSDK();

      // Convert the summary text to speech using ElevenLabs
      const audio = await puterSDK.ai.txt2speech(summary, {
        provider: "elevenlabs",
        model: "eleven_multilingual_v2",
        voice: "21m00Tcm4TlvDq8ikWAM",
        output_format: "mp3_44100_128",
      });

      // Play the audio
      if (audio && typeof audio.play === "function") {
        audio.play();
      } else {
        console.warn("Audio object not available or play method not found");
        throw new Error("Unable to play audio from text-to-speech API");
      }
    } catch (err) {
      console.error("Error converting text to speech:", err);
      setError("Failed to convert summary to speech. Please try again.");
    } finally {
      setIsSpeaking(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-600 mb-4">
            Prescription Analyzer
          </h1>
          <p className="text-lg text-neutral-500 max-w-2xl mx-auto antialiased mb-6">
            Upload your medical prescription image and let it handle the rest.
          </p>
          <div className="flex justify-center mb-8">
            <LanguageSelector onLanguageChange={(lang) => setLanguage(lang)} />
          </div>
          <div className="flex justify-center mb-6">
            <div className="w-full max-w-sm text-left">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Telegram chat ID (optional)
              </label>
              <input
                type="text"
                value={chatId}
                onChange={(e) => setChatId(e.target.value)}
                placeholder="e.g. 123456789"
                className="block w-full border border-dashed border-neutral-300 px-3 py-2 text-sm text-gray-700 focus:border-black focus:outline-none"
              />
              <p className="mt-2 text-xs text-neutral-500">
                If provided, the summary is sent automatically after generation.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-dashed border-neutral-300 p-6 mb-8  ">
          <div className="flex flex-col items-center">
            <div className="w-fit max-w-md mb-4 align-center ml-15">
              <label className="block text-sm font-medium text-gray-600 mb-3 ">
                Upload an image to extract text
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={isLoading}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-600 file:text-white
                  hover:file:bg-blue-700
                  disabled:opacity-50"
              />
            </div>

            {isLoading && (
              <div className="flex items-center justify-center mt-4">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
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
                Processing image...
              </div>
            )}
            {isSending && (
              <div className="flex items-center justify-center mt-4 text-sm text-neutral-500">
                Sending summary to Telegram...
              </div>
            )}

            {error && (
              <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-none max-w-md">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Display summary */}
        {summary && (
          <div className="bg-white rounded-none border border-dashed border-neutral-300 p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Summary</h2>
              <button
                ref={speechButtonRef}
                onClick={handleSpeakSummary}
                disabled={isSpeaking}
                className={`px-4 py-2 rounded-lg font-medium ${
                  isSpeaking
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-black text-white"
                }`}
              >
                {isSpeaking ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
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
                    Speaking...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-1"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Speak Summary
                  </span>
                )}
              </button>
            </div>
            <div className="prose prose-blue max-w-none">
              <div className="whitespace-pre-wrap text-gray-700">{summary}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
