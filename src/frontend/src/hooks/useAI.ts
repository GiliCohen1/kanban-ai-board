import { useState, useEffect } from "react";
import { getAISuggestions } from "../services/aiService";

const useAI = (input: string) => {
  const [response, setResponse] = useState<string[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!input) return;

    const getAIResponse = async () => {
      setLoading(true);
      setError(null);
      try {
        const aiResponse = await getAISuggestions(input);
        setResponse(aiResponse);
      } catch (err) {
        setError("Failed to fetch AI response");
      } finally {
        setLoading(false);
      }
    };

    getAIResponse();
  }, [input]);

  return { response, loading, error };
};

export default useAI;
