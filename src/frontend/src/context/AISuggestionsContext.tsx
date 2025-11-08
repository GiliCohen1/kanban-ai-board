// src/context/AISuggestionsContext.tsx
import React, { createContext, useContext, useState, useCallback } from "react";
import api from "../config/api";

export interface AISuggestion {
  title: string;
  description?: string;
  priority?: string;
  category?: string;
}

interface AISuggestionsContextType {
  suggestions: AISuggestion[];
  loading: boolean;
  error: string | null;
  fetchSuggestions: (userId?: string) => Promise<void>;
}

const AISuggestionsContext = createContext<
  AISuggestionsContextType | undefined
>(undefined);

export const AISuggestionsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSuggestions = useCallback(async (userId?: string) => {
    setLoading(true);
    setError(null);
    try {
      const query = userId ? `?userId=${userId}` : "";
      const res = await api.get(`/api/ai/suggestions${query}`);
      setSuggestions(res.data.suggestions || []);
    } catch (err) {
      console.error("Error fetching AI suggestions:", err);
      setError("Failed to fetch suggestions");
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <AISuggestionsContext.Provider
      value={{ suggestions, loading, error, fetchSuggestions }}
    >
      {children}
    </AISuggestionsContext.Provider>
  );
};

export const useAISuggestions = (): AISuggestionsContextType => {
  const context = useContext(AISuggestionsContext);
  if (!context)
    throw new Error(
      "useAISuggestions must be used within AISuggestionsProvider"
    );
  return context;
};
