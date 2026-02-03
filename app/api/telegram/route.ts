export async function POST(request: Request) {
  try {
    const { chatId, text } = (await request.json()) as {
      chatId?: string;
      text?: string;
    };

    if (!chatId || !text) {
      return new Response("Missing chatId or text", { status: 400 });
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    if (!token) {
      return new Response("Telegram bot token is not configured", {
        status: 500,
      });
    }

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          disable_web_page_preview: true,
        }),
      }
    );

    if (!response.ok) {
      const message = await response.text();
      return new Response(message || "Telegram API error", { status: 502 });
    }

    return new Response("OK", { status: 200 });
  } catch (error) {
    console.error("Telegram send error:", error);
    return new Response("Unexpected server error", { status: 500 });
  }
}
