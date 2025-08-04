// Usage: const { loading, error, streamSuggestion } = useOpenAI(apiKey)
import { useState } from "react";
import { simulateDemoStreaming, streamOpenAIResponse } from "../api/openai";

export default function useOpenAI(apiKey) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function streamSuggestion(prompt, onChunk) {
    setLoading(true);
    setError(null);

    try {
      let result;

      if (!apiKey || apiKey === "demo-key") {
        // Use demo streaming for development/demo
        result = await simulateDemoStreaming(onChunk);
      } else {
        // Use real OpenAI API
        result = await streamOpenAIResponse(apiKey, prompt, onChunk);
      }

      return result;
    } catch (err) {
      console.error("OpenAI streaming error:", err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, streamSuggestion };
}
