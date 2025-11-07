// backend/src/services/aiService.ts
import axios from "axios";
import config from "../config";

interface TaskSuggestion {
  title: string;
  description: string;
  priority?: string;
  category?: string;
}

export class AIService {
  private apiKey: string;
  private apiUrl: string;

  constructor() {
    this.apiKey = config.ai.apiKey;
    this.apiUrl = config.ai.apiUrl;
  }

  async generateTaskSuggestions(tasks: string[]): Promise<TaskSuggestion[]> {
    try {
      const prompt = `
        Based on the following user tasks:
        ${tasks.map((t) => `- ${t}`).join("\n")}
        Suggest 5 new relevant tasks that would make sense for this user.
        Respond strictly in JSON format:
        [{"title": "", "description": "", "priority": "", "category": ""}]
      `;

      const response = await axios.post(
        this.apiUrl,
        {
          model: config.ai.model,
          messages: [{ role: "user", content: prompt }],
          temperature: 0.8,
        },
        {
          headers: {
            Authorization: `Bearer ${this.apiKey}`,
          },
        }
      );

      const content = response.data.choices?.[0]?.message?.content;
      return JSON.parse(content);
    } catch (err) {
      console.error("AIService error:", err);
      return [];
    }
  }
}

export const aiService = new AIService();
