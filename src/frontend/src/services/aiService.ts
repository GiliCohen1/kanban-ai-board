export async function getAISuggestions(boardId: string): Promise<string[]> {
  const res = await fetch(
    `/api/ai/suggestions?boardId=${encodeURIComponent(boardId)}`
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch AI suggestions: ${res.status} ${text}`);
  }
  const data = await res.json();
  return data.suggestions || [];
}
