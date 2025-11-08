// backend/src/services/aiService.ts
import axios from "axios";
import config from "../config";

export interface TaskSuggestion {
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

  // Generate suggestions based on user's tasks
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
      console.error("AIService error generating task suggestions:", err);
      return [];
    }
  }

  // Generate random/popular tasks (no userId)
  async generateRandomTasks(): Promise<TaskSuggestion[]> {
    try {
      const prompt = `
        You are a project management assistant.
        Generate 5 realistic and common Kanban tasks that many software teams might have.
        Each task should include:
        - title
        - description (optional)
        - priority (Low, Medium, High)
        - category (e.g., Development, Testing, Planning)
        
        Respond strictly in JSON format like:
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
      console.error("AIService error generating random tasks:", err);
      return [];
    }
  }
}

// Example: user-specific tasks (from DB or mock)
export async function getTasksForUser(userId: string): Promise<string[]> {
  // TODO: replace with DB query
  return ["Finish project report", "Clean up backlog", "Prepare presentation"];
}

export const aiService = new AIService();
