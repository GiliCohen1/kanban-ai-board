import { Plus } from "lucide-react";

export default function NewTaskButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="
        fixed bottom-6 right-6 
        bg-indigo-600 text-white rounded-full p-4 shadow-lg 
        hover:bg-indigo-700 transition-all 
        flex items-center justify-center
      "
    >
      <Plus className="w-5 h-5" />
    </button>
  );
}
