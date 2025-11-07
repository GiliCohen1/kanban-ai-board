import React, { useState } from "react";
import BoardComponent from "../components/board/Board";
import SuggestionsPanel from "../components/SuggestionsPanel";
import { Navbar } from "../components/Navbar";
import NewTaskButton from "../components/board/NewTaskButton";
import NewTaskModal from "../components/board/NewTaskModal";

export default function BoardPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      <main className="pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="flex flex-col md:flex-row gap-6"
          style={{ alignItems: "center" }}
        >
          <div className="flex-1">
            <BoardComponent />
          </div>
          <div className="w-full md:w-80">
            <SuggestionsPanel />
          </div>
        </div>
      </main>

      <NewTaskButton onClick={() => setOpen(true)} />
      <NewTaskModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
