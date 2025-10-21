// src/App.jsx
import React, { useState } from "react";
import ScorerDashboard from "./pages/ScorerDashboard";
import LiveScoreViewer from "./pages/LiveScoreViewer";

function App() {
  const [page, setPage] = useState("viewer"); // Default: viewer page

  const renderPage = () => {
    if (page === "scorer") {
      return <ScorerDashboard onBack={() => setPage("viewer")} />;
    } else {
      return <LiveScoreViewer onScorerClick={() => setPage("scorer")} />;
    }
  };

  return <>{renderPage()}</>;
}

export default App;