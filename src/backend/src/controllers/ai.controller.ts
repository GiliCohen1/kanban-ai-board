// src/controllers/ai.controller.ts
import { Request, Response } from "express";
import fetch from "node-fetch";

export async function getAISuggestions(req: Request, res: Response) {
  try {
    const boardId = req.query.boardId as string;
    if (!boardId) {
      return res.status(400).json({ error: "Missing boardId" });
    }

    const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
    if (!OPENAI_API_KEY) {
      console.warn("⚠️ No AI key found — returning mock data");
      return res.json({
        suggestions: [
          `🧠 Review tasks on board ${boardId}`,
          "💡 Split large tasks into subtasks",
          "✨ Add automatic task estimation field",
          "📈 Use AI to detect overdue tasks",
        ],
      });
    }

    // Real AI mode (optional)
    const prompt = `You are an AI project assistant. Analyze the kanban board with ID ${boardId} and suggest improvements.`;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 200,
      }),
    });

    const data = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text =
      data.choices?.[0]?.message?.content || "No response from AI model";

    const suggestions = text
      .split(/\n|-/)
      .map((s: string) => s.trim())
      .filter((s: string) => s.length > 3);

    return res.json({ suggestions });
  } catch (err: any) {
    console.error("AI suggestions error:", err);
    return res.status(500).json({ error: err.message || "Internal error" });
  }
}
