export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "todo" | "in-progress" | "done";
  priority?: "low" | "medium" | "high";
  assignee?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BoardContextValue {
  boardId: string;
  tasks: Task[];
  aiSuggestions: string[];
  refreshAISuggestions: () => Promise<void>;
  addTask: (title: string, description?: string) => void;
}
