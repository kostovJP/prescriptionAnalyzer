"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Header from "@/components/blood-report-parser/Header";
import UploadSection from "@/components/blood-report-parser/UploadSection";
import ResultDisplay from "@/components/blood-report-parser/ResultDisplay";
import FeaturesSection from "@/components/blood-report-parser/FeaturesSection";
import Footer from "@/components/blood-report-parser/Footer";

// Define TypeScript interfaces
interface ApiResponse {
  message?: {
    content?: string | any[];
  };
}

export default function Home() {
  const [description, setDescription] = useState<string | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>("English");
  const [chatId, setChatId] = useState<string>("");
  const chatIdRef = useRef<string>(chatId);
  const languageRef = useRef<string>(language);
  const summaryRef = useRef<string | null>(summary);

  // Update refs when state changes
  useEffect(() => {
    chatIdRef.current = chatId;
    languageRef.current = language;
    summaryRef.current = summary;
  }, [chatId, language, summary]);

  // Initialize chatId from localStorage with hydration-safe approach
  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const saved = localStorage.getItem("demo_chat_id");
      if (saved) {
        setChatId(saved);
      }
    }
  }, []);

  // Save chatId to localStorage with error handling
  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      try {
        localStorage.setItem("demo_chat_id", chatId);
      } catch (err) {
        console.error("Failed to save chat ID to localStorage:", err);
      }
    }
  }, [chatId]);

  // Memoized function to send summary to Telegram
  const sendSummaryIfNeeded = useCallback(async (text: string) => {
    const currentChatId = chatIdRef.current;
    if (!currentChatId?.trim()) return;

    try {
      setIsSending(true);
      const response = await fetch("/api/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatId: currentChatId.trim(), text }),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message || "Failed to send blood report analysis");
      }
    } catch (err: any) {
      console.error("Error sending blood report analysis:", err);
      setError("Telegram send failed. Analysis generated successfully.");
    } finally {
      setIsSending(false);
    }
  }, []);

  // Function to generate structured JSON response using PuterSDK chat and save as JSON file
  const generateEnhancedResponse = useCallback(async (summaryText: string) => {
    try {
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

      // Generate structured JSON response based on the summary
      const enhancedResponse = await puterSDK.ai.chat(
        `Based on this blood report summary: "${summaryText}", please provide a structured JSON response with the following fields:
 You are an AI medical data extraction system.

Your task is to analyze blood test reports from Indian diagnostic laboratories.
Reports may be in PDF, image, or unstructured text format and may vary in layout, language, and structure.

You must:

1. Identify and extract important medical parameters.
2. Handle variations in naming, tables, and formatting.
3. Normalize all values into a clean structured format.
4. Never invent data.
5. If a value is missing or unreadable, return null.

You MUST always return valid JSON in the exact format below.
Do NOT add explanations, markdown, or extra text.
Do NOT change keys.
Do NOT omit any fields.

Return only JSON.

JSON FORMAT:

{
  "patient_info": {
    "name": null,
    "age": null,
    "gender": null,
    "patient_id": null,
    "report_date": null,
    "lab_name": null
  },

  "test_results": {
    "hemoglobin": {
      "value": null,
      "unit": "g/dL",
      "reference_range": null,
      "status": null
    },

    "total_wbc": {
      "value": null,
      "unit": "cells/cumm",
      "reference_range": null,
      "status": null
    },

    "platelets": {
      "value": null,
      "unit": "cells/cumm",
      "reference_range": null,
      "status": null
    },

    "rbc_count": {
      "value": null,
      "unit": "million/cumm",
      "reference_range": null,
      "status": null
    },

    "blood_sugar_fasting": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    },

    "blood_sugar_pp": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    },

    "cholesterol_total": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    },

    "hdl": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    },

    "ldl": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    },

    "triglycerides": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    },

    "creatinine": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    },

    "urea": {
      "value": null,
      "unit": "mg/dL",
      "reference_range": null,
      "status": null
    }
  },

  "abnormal_flags": [],

  "overall_summary": null,

  "confidence_level": null
}

STATUS RULES:
- "Low" if below reference range
- "Normal" if within range
- "High" if above range
- null if cannot be determined

CONFIDENCE LEVEL:
- "High" = Clear readable report
- "Medium" = Partial data
- "Low" = Poor quality input

Make sure to return only valid JSON, nothing else.`,
      );

      // Extract the content from the response
      const extractContent = (response: any) => {
        if (!response || typeof response !== "object")
          return { error: "No response received." };
        const maybe = response as ApiResponse;
        const content = maybe.message?.content;

        if (typeof content === "string") {
          // Try to parse as JSON if it's a string
          try {
            return JSON.parse(content);
          } catch (e) {
            // If it's not valid JSON, wrap it in a content field
            return { content };
          }
        }
        if (Array.isArray(content)) {
          const first = content.find((part) => typeof part === "string");
          if (typeof first === "string") {
            try {
              return JSON.parse(first);
            } catch (e) {
              return { content: first };
            }
          }
        }
        return content ?? response;
      };

      const structuredJson = extractContent(enhancedResponse);

      // Save the structured JSON response to the data folder via API as a JSON file
      const response = await fetch("/api/process-summary-json", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          summary: structuredJson,
          fileType: "json",
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(
          "Error saving structured JSON response:",
          errorData.error,
        );
        return null;
      }

      const result = await response.json();

      if (result.success) {
        console.log(`Structured JSON response saved to: ${result.file_path}`);
        return structuredJson;
      } else {
        console.error(
          "Failed to save structured JSON response in API response",
        );
        return null;
      }
    } catch (error) {
      console.error("Error in generateEnhancedResponse:", error);
      setError(
        "Failed to generate structured JSON response. Using basic analysis.",
      );
      return null;
    }
  }, []);

  // Memoized function to handle file upload
  const handleFileUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      // Validate file type
      if (!file.type.startsWith("image/")) {
        setError("Please upload an image file (JPG, PNG, etc.)");
        return;
      }

      setIsLoading(true);
      setError(null);
      setDescription(null);
      setSummary(null);

      try {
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
          `Output should be in ${languageRef.current}, The user is a senior citizen who is having a hard time understanding the blood report.Dont forget to give a (conclusion) 
          at last of the analysis in normal human word Explain it in a very simple, short manner like a caring guardian teaching their grandchild please make it sound sweet like a human 
          and dont use ai generated style texts and sentences . Use simple words, speak as if you're a loving family member explaining blood test results to someone you care about deeply.
         Only provide information if the extracted text appears to be from a medical blood report. If it's not a valid blood report, respond with "This is not a valid blood report" 
         also dont say anything outside the blood report dont even ask the user anything because youre now giving answers for a user application (dont write beginning and ending at all like for eg : Sweet and simple, here's what your paper says, in easy words:
       and If anything on the list is unclear, please show this to your doctor or lab technician so they can confirm the exact values, dont use any dash type symbol stick to normal human wordings. ): ${extractedText}`,
        );

        // Extract the summary from the response
        const extractText = (response: any) => {
          if (!response || typeof response !== "object")
            return "No response received.";
          const maybe = response as ApiResponse;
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

        // Generate structured JSON response using PuterSDK chat and save as JSON file
        await generateEnhancedResponse(summaryText);
      } catch (err: any) {
        console.error("Error processing uploaded blood report:", err);
        setError(
          err.message ||
            "Failed to process uploaded blood report. Please try again.",
        );
      } finally {
        setIsLoading(false);
      }
    },
    [sendSummaryIfNeeded, generateEnhancedResponse],
  );

  // Memoized function to handle speaking summary
  const handleSpeakSummary = useCallback(async () => {
    const currentSummary = summaryRef.current;
    if (!currentSummary) return;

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
      const audio = await puterSDK.ai.txt2speech(currentSummary, {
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
    } catch (err: any) {
      console.error("Error converting blood report analysis to speech:", err);
      setError(
        err.message ||
          "Failed to convert blood report analysis to speech. Please try again.",
      );
    } finally {
      setIsSpeaking(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Header
          language={language}
          onLanguageChange={setLanguage}
          chatId={chatId}
          onChatIdChange={setChatId}
        />
        <UploadSection
          isLoading={isLoading}
          onFileUpload={handleFileUpload}
          error={error}
        />
        {isSending && (
          <div
            className="flex items-center justify-center mt-4 text-sm text-blue-600 w-full max-w-5xl mx-auto"
            role="status"
            aria-live="polite"
          >
            <svg
              className="motion-safe:animate-pulse mr-2 h-4 w-4 text-blue-600"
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
        <ResultDisplay
          summary={summary}
          isSpeaking={isSpeaking}
          onSpeakSummary={handleSpeakSummary}
        />
        <FeaturesSection />
        <Footer />
      </div>
    </div>
  );
}
