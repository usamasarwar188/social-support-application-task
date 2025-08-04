const OPENAI_API_URL = "https://api.openai.com/v1/chat/completions";

const SYSTEM_MESSAGE = {
  role: "system",
  content:
    "You are a helpful assistant that helps people write descriptions for social support applications. Provide clear, honest, and detailed responses that would be appropriate for a government social support application. Keep responses professional and factual. IMPORTANT: Always respond with plain text only - do not use any markdown formatting, bullet points, numbered lists, or special characters. Write in natural, flowing paragraphs.",
};

// Demo streaming simulation for development/demo purposes
export async function simulateDemoStreaming(onChunk) {
  const demoText =
    "This is a demo response with streaming effect. Please provide a valid OpenAI API key to use real AI assistance. The streaming feature will show real-time text generation as the AI writes your content.";

  for (let i = 0; i < demoText.length; i++) {
    await new Promise((resolve) => setTimeout(resolve, 50));
    onChunk(demoText.slice(0, i + 1));
  }

  return demoText;
}

// Stream response from OpenAI API with real-time chunks
export async function streamOpenAIResponse(apiKey, prompt, onChunk) {
  const response = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [SYSTEM_MESSAGE, { role: "user", content: prompt }],
      max_tokens: 500,
      temperature: 0.7,
      stream: true,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage =
      errorData.error?.message ||
      `HTTP ${response.status}: ${response.statusText}`;

    if (errorMessage.includes("quota") || errorMessage.includes("billing")) {
      throw new Error(
        `API Quota Exceeded: ${errorMessage}. Please check your OpenAI billing and plan.`
      );
    }

    throw new Error(errorMessage);
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullText = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split("\n");

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6);
        if (data === "[DONE]") break;

        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            fullText += content;
            onChunk(fullText);
          }
        } catch {
          // Ignore parsing errors for incomplete chunks
        }
      }
    }
  }

  return fullText.trim();
}

// Legacy function - kept for backward compatibility
export async function fetchOpenAISuggestion(apiKey, prompt) {
  const res = await fetch(OPENAI_API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [SYSTEM_MESSAGE, { role: "user", content: prompt }],
    }),
  });

  if (!res.ok) throw new Error("OpenAI API error");
  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}
