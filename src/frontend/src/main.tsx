import React from "react";
import ReactDOM from "react-dom/client";
import { BoardProvider } from "./context/BoardContext";
import { ThemeProvider } from "./context/ThemeContext";
import { AISuggestionsProvider } from "./context/AISuggestionsContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <BoardProvider>
        <AISuggestionsProvider>
          <App />
        </AISuggestionsProvider>
      </BoardProvider>
    </ThemeProvider>
  </React.StrictMode>
);
