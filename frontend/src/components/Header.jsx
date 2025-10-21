// src/components/Header.jsx
import React from "react";
import { LogOut, User } from "lucide-react";

export default function Header({ scorerName = "Rahul Kumar", onLogout }) {
  const styles = {
    header: {
      background: "#111827",
      color: "white",
      padding: "16px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    },
    left: { fontSize: "20px", fontWeight: "bold" },
    right: { display: "flex", alignItems: "center", gap: "16px" },
    user: { display: "flex", alignItems: "center", gap: "8px" },
    logout: {
      background: "#dc2626",
      border: "none",
      color: "white",
      padding: "8px 16px",
      borderRadius: "8px",
      cursor: "pointer"
    }
  };

  return (
    <header style={styles.header}>
      <div style={styles.left}>🏏 UniPlay Scorer</div>
      <div style={styles.right}>
        <div style={styles.user}>
          <User size={18} />
          <span>{scorerName}</span>
        </div>
        <button style={styles.logout} onClick={onLogout}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </header>
  );
}
