import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { Layout } from "./components/Layout";
import BoardPage from "./pages/BoardPage";

const App = () => {
  return (
    <ThemeProvider>
      <Layout>
        <BoardPage />
      </Layout>
    </ThemeProvider>
  );
};

export default App;
