// src/pages/LiveScoreViewer.jsx
import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import { Wifi, WifiOff } from "lucide-react";

const socket = io("http://localhost:8002");

export default function LiveScoreViewer({ onScorerClick }) {
  const [score, setScore] = useState({
    teamA: "CSE XI",
    teamB: "ECE Tigers",
    runs: 0,
    wickets: 0,
    overs: 0,
    balls: 0,
    lastBalls: [],
  });
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("✅ Viewer Connected");
      setIsConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("❌ Viewer Disconnected");
      setIsConnected(false);
    });

    socket.on("scoreUpdate", (newScore) => {
      console.log("📊 Viewer Score:", newScore);
      setScore(newScore);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("scoreUpdate");
    };
  }, []);

  const getBallColor = (ball) => {
    switch (ball) {
      case "W": return "#ef4444";
      case "6": return "#7c3aed";
      case "4": return "#3b82f6";
      case "WD": return "#f59e0b";
      default: return "#6b7280";
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #1e293b, #334155)", margin: 0, padding: 0 }}>
      {/* Header */}
      <div style={{
        background: "#111827",
        color: "white",
        padding: "16px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
      }}>
        <div style={{ fontSize: "22px", fontWeight: "bold" }}>
          🏏 UniPlay Live Score
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: isConnected ? "#ef4444" : "#6b7280",
            color: "white",
            padding: "6px 16px",
            borderRadius: "20px",
            fontWeight: "bold",
            fontSize: "14px",
            animation: isConnected ? "pulse 2s infinite" : "none",
          }}>
            {isConnected ? <Wifi size={16} /> : <WifiOff size={16} />}
            <span>{isConnected ? "LIVE" : "OFFLINE"}</span>
          </div>
          {onScorerClick && (
            <button
              onClick={onScorerClick}
              style={{
                background: "#7c3aed",
                color: "white",
                border: "none",
                padding: "10px 20px",
                borderRadius: "8px",
                fontWeight: "600",
                cursor: "pointer",
                fontSize: "14px",
              }}
            >
              🔐 Admin Login
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        padding: "40px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 70px)",
      }}>
        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "48px",
          maxWidth: "800px",
          width: "100%",
          boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
        }}>
          {/* Team Names */}
          <div style={{
            textAlign: "center",
            fontSize: "28px",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "24px",
          }}>
            <span style={{ color: "#7c3aed" }}>{score.teamA}</span>
            <span style={{ color: "#6b7280", margin: "0 12px", fontSize: "22px" }}>vs</span>
            <span style={{ color: "#3b82f6" }}>{score.teamB}</span>
          </div>

          {/* Score Display */}
          <div style={{
            textAlign: "center",
            padding: "40px",
            background: "linear-gradient(135deg, #7c3aed, #a855f7)",
            borderRadius: "16px",
            margin: "24px 0",
            boxShadow: "0 10px 30px rgba(124, 58, 237, 0.3)",
          }}>
            <div style={{
              fontSize: "80px",
              fontWeight: "bold",
              color: "white",
              lineHeight: "1",
              marginBottom: "16px",
            }}>
              {score.runs}/{score.wickets}
            </div>
            <div style={{
              fontSize: "26px",
              color: "rgba(255,255,255,0.95)",
              fontWeight: "500",
            }}>
              Overs: {score.overs}.{score.balls}
            </div>
          </div>

          {/* Last 6 Balls */}
          <div style={{ marginTop: "32px" }}>
            <div style={{
              fontSize: "18px",
              fontWeight: "600",
              color: "#6b7280",
              marginBottom: "20px",
              textAlign: "center",
            }}>
              Last 6 Balls
            </div>
            <div style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}>
              {score.lastBalls && score.lastBalls.length > 0 ? (
                score.lastBalls.map((ball, index) => (
                  <div
                    key={index}
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: getBallColor(ball),
                      color: "white",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "22px",
                      boxShadow: "0 6px 12px rgba(0,0,0,0.25)",
                    }}
                  >
                    {ball}
                  </div>
                ))
              ) : (
                <p style={{ color: "#9ca3af", textAlign: "center", width: "100%", fontSize: "16px" }}>
                  No balls bowled yet
                </p>
              )}
            </div>
          </div>

          {/* Offline Message */}
          {!isConnected && (
            <div style={{
              marginTop: "32px",
              padding: "20px",
              background: "#fef3c7",
              border: "2px solid #fbbf24",
              borderRadius: "12px",
              textAlign: "center",
              color: "#92400e",
              fontSize: "16px",
              fontWeight: "500",
            }}>
              ⚠️ Connecting to server...
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}