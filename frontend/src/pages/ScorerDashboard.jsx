// src/pages/ScorerDashboard.jsx
import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import {
  Play,
  CheckCircle,
} from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";

// ✅ Correct port - backend runs on 8002
const socket = io("http://localhost:8002");

export default function ScorerDashboard({ onBack }) {
  const [view, setView] = useState("dashboard");
  const [score, setScore] = useState({
    teamA: "",
    teamB: "",
    runs: 0,
    wickets: 0,
    overs: 0,
    balls: 0,
    lastBalls: [],
  });

  useEffect(() => {
    // Listen for score updates from backend
    socket.on("scoreUpdate", (newScore) => {
      console.log("Score Update Received:", newScore);
      setScore(newScore);
    });

    // Cleanup on unmount
    return () => {
      socket.off("scoreUpdate");
    };
  }, []);

  const handleBallClick = (val) => {
    console.log("Ball Clicked:", val);
    socket.emit("ballUpdate", val);
  };

  const handleLogout = () => {
    if (onBack) {
      onBack(); // Go back to viewer page
    } else {
      alert("Logged out successfully!");
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #4b5563, #6b7280, #9ca3af)",
      padding: "20px",
    },
    scoreBox: {
      background: "white",
      padding: "24px",
      borderRadius: "12px",
      maxWidth: "600px",
      margin: "20px auto",
      textAlign: "center",
      boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    },
    scoreTitle: { 
      fontSize: "32px", 
      fontWeight: "bold", 
      marginBottom: "8px",
      color: "#111827"
    },
    teamNames: {
      fontSize: "18px",
      color: "#6b7280",
      marginBottom: "16px"
    },
    overs: { 
      color: "#6b7280", 
      fontSize: "16px",
      marginTop: "8px"
    },
    ballGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "12px",
      marginTop: "20px",
    },
    ballBtn: {
      border: "2px solid #7c3aed",
      padding: "16px",
      borderRadius: "8px",
      fontSize: "20px",
      fontWeight: "bold",
      color: "#7c3aed",
      background: "white",
      cursor: "pointer",
      transition: "0.3s",
    },
    lastBalls: {
      display: "flex",
      gap: "8px",
      justifyContent: "center",
      marginTop: "20px",
      flexWrap: "wrap"
    },
  };

  const DashboardView = () => (
    <div style={{ textAlign: "center", marginTop: "50px", color: "white" }}>
      <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
        🏏 Scorer Dashboard
      </h1>
      <p style={{ fontSize: "18px", marginBottom: "30px", color: "#d1d5db" }}>
        Start scoring your cricket match
      </p>
      <button
        style={{
          background: "linear-gradient(135deg, #16a34a, #15803d)",
          color: "white",
          padding: "14px 28px",
          border: "none",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "16px",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          boxShadow: "0 4px 12px rgba(22, 163, 74, 0.4)"
        }}
        onClick={() => setView("scoring")}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
        }}
      >
        <Play size={20} /> Start Scoring
      </button>
    </div>
  );

  const ScoringView = () => (
    <div style={styles.scoreBox}>
      {/* Team Names */}
      <div style={styles.teamNames}>
        <strong>{score.teamA || "CSE XI"}</strong> vs <strong>{score.teamB || "ECE Tigers"}</strong>
      </div>

      {/* Current Score - BIG DISPLAY */}
      <h2 style={{
        fontSize: "48px",
        fontWeight: "bold",
        color: "#111827",
        margin: "16px 0",
        textAlign: "center"
      }}>
        {score.runs || 0}/{score.wickets || 0}
      </h2>
      
      {/* Overs */}
      <p style={styles.overs}>
        Overs: {score.overs}.{score.balls}
      </p>

      {/* Last 6 Balls */}
      <div style={styles.lastBalls}>
        {score.lastBalls && score.lastBalls.length > 0 ? (
          score.lastBalls.map((b, i) => (
            <div
              key={i}
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background:
                  b === "W" ? "#ef4444" : 
                  b === "6" ? "#7c3aed" : 
                  b === "4" ? "#3b82f6" : 
                  b === "WD" ? "#f59e0b" :
                  "#6b7280",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "14px"
              }}
            >
              {b}
            </div>
          ))
        ) : (
          <p style={{ color: "#9ca3af" }}>No balls bowled yet</p>
        )}
      </div>

      {/* Ball Input Buttons */}
      <div style={styles.ballGrid}>
        {["0", "1", "2", "3", "4", "6", "W", "WD"].map((val) => (
          <button
            key={val}
            style={styles.ballBtn}
            onClick={() => handleBallClick(val)}
            onMouseEnter={(e) => {
              e.target.style.background = "#7c3aed";
              e.target.style.color = "white";
              e.target.style.transform = "scale(1.05)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "white";
              e.target.style.color = "#7c3aed";
              e.target.style.transform = "scale(1)";
            }}
          >
            {val}
          </button>
        ))}
      </div>

      {/* Back Button */}
      <button
        style={{
          marginTop: "20px",
          background: "#16a34a",
          color: "white",
          border: "none",
          padding: "12px 20px",
          borderRadius: "8px",
          fontWeight: "bold",
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
        }}
        onClick={() => setView("dashboard")}
        onMouseEnter={(e) => {
          e.target.style.background = "#15803d";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "#16a34a";
        }}
      >
        <CheckCircle size={20} /> Back to Dashboard
      </button>
    </div>
  );

  return (
    <>
      <Header onLogout={handleLogout} />
      <div style={styles.container}>
        {view === "dashboard" ? <DashboardView /> : <ScoringView />}
      </div>
      <Footer />
    </>
  );
}