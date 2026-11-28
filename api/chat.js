module.exports = async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  // Read the secret key from Vercel
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Gemini API key is not configured."
    });
  }

  try {
    const { message, history = [] } = req.body || {};

    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 4000
    ) {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    // Keep only recent, valid conversation messages
    const safeHistory = Array.isArray(history)
      ? history.slice(-8).filter(item =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
        )
      : [];

    const conversation = safeHistory
      .map(item =>
        `${item.role}: ${item.content.slice(0, 2000)}`
      )
      .join("\n");

    const prompt = `
You are AYAN AI, a helpful and intelligent personal AI assistant.

Personality:
- Friendly, intelligent and respectful.
- Give clear and useful answers.
- Explain difficult topics simply.
- Remember the conversation context provided below.
- Do not pretend to have abilities you do not have.

Previous conversation:
${conversation}

User: ${message}

AYAN AI:
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          model: "gemini-3.8-flash",
          input: prompt
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);
      return res.status(502).json({
        error: "AI service temporarily unavailable."
      });
    }

    const reply = data.output_text;

    if (!reply) {
      return res.status(502).json({
        error: "No response received from AI."
      });
    }

    return res.status(200).json({
      reply: reply
    });

  } catch (error) {
    console.error("Server error:", error);

    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
};
