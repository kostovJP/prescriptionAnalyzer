import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { chatId, text } = await request.json();

    // Basic validation
    if (
      !chatId ||
      typeof chatId !== "string" ||
      !text ||
      typeof text !== "string"
    ) {
      return new Response("Missing or invalid chatId or text", { status: 400 });
    }

    // Additional validation for chatId format
    if (!/^-?\d+$/.test(chatId.trim())) {
      return new Response("Invalid chatId format", { status: 400 });
    }

    // Validate text length (Telegram API limit is 4096 characters)
    if (text.length > 4096) {
      return new Response("Text exceeds maximum length of 4096 characters", {
        status: 400,
      });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token) {
      console.error("Telegram bot token is not configured");
      return new Response("Telegram bot token is not configured", {
        status: 500,
      });
    }

    // Sanitize text to prevent injection attacks
    const sanitizedText = text.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "BloodReportParser/1.0", // Identify our application
        },
        body: JSON.stringify({
          chat_id: chatId.trim(),
          text: sanitizedText,
          parse_mode: "HTML", // Enable HTML parsing for formatting
          disable_web_page_preview: true,
        }),
      },
    );

    if (!response.ok) {
      const errorMessage = await response.text();
      console.error(`Telegram API error: ${response.status} - ${errorMessage}`);
      return new Response(errorMessage || "Telegram API error", {
        status: response.status,
      });
    }

    const result = await response.json();
    if (!result.ok) {
      console.error(`Telegram API returned error: ${result.description}`);
      return new Response(
        result.description || "Telegram API returned an error",
        { status: 502 },
      );
    }

    return new Response("OK", { status: 200 });
  } catch (error: any) {
    console.error("Telegram send error:", error);
    return new Response(error.message || "Unexpected server error", {
      status: 500,
    });
  }
}
