import { useState } from "react";
import { GCCExplanation } from "./components/GCCExplanation";
import { GCCTerminal } from "./components/GCCTerminal";
import { GCCAnalysis } from "./components/GCCAnalysis";

type Tab = "explanation" | "terminal" | "analysis";

const tabs: { id: Tab; label: string; badge?: string }[] = [
  { id: "explanation", label: "GCC Explained" },
  { id: "terminal", label: "Terminal Lab", badge: "INTERACTIVE" },
  { id: "analysis", label: "Deep Analysis" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("explanation");

  return (
    <div
      style={{
        fontFamily: "'JetBrains Mono', 'Share Tech Mono', monospace",
        background: "#080808",
        minHeight: "100vh",
        color: "#e5e5e5",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Nav */}
      <header
        style={{
          background: "#0a0a0a",
          borderBottom: "1px solid #1a1a1a",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            padding: "0 1.5rem",
            height: "52px",
            gap: "1.5rem",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexShrink: 0 }}>
            <div
              style={{
                width: "28px",
                height: "28px",
                background: "linear-gradient(135deg, #ef4444, #FFD700)",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.65rem",
                fontWeight: 800,
                color: "#000",
              }}
            >
              GH
            </div>
            <div>
              <div style={{ fontSize: "0.7rem", color: "#FFD700", fontWeight: 700, lineHeight: 1.1 }}>
                GreedHunter Academy
              </div>
              <div style={{ fontSize: "0.55rem", color: "#555", letterSpacing: "0.1em" }}>
                GCC WORKSHOP v1.0
              </div>
            </div>
          </div>

          {/* Separator */}
          <div style={{ width: "1px", height: "28px", background: "#1e1e1e" }} />

          {/* Tabs */}
          <nav style={{ display: "flex", gap: "0", flex: 1 }}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: `2px solid ${activeTab === tab.id ? "#FFD700" : "transparent"}`,
                  color: activeTab === tab.id ? "#FFD700" : "#555",
                  padding: "0 1rem",
                  height: "52px",
                  cursor: "pointer",
                  fontSize: "0.68rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: "0.04em",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  transition: "color 0.15s",
                  whiteSpace: "nowrap",
                  marginBottom: "-1px",
                }}
              >
                {tab.label}
                {tab.badge && (
                  <span
                    style={{
                      background: "rgba(239,68,68,0.15)",
                      border: "1px solid rgba(239,68,68,0.4)",
                      color: "#ef4444",
                      fontSize: "0.5rem",
                      padding: "0.1rem 0.35rem",
                      borderRadius: "2px",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>

          {/* Status */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.6rem",
              color: "#555",
              flexShrink: 0,
            }}
          >
            <span style={{ color: "#22c55e" }}>●</span>
            gcc (Ubuntu 14.2.0) ready
          </div>
        </div>
      </header>

      {/* Content */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {activeTab === "explanation" && (
          <div style={{ flex: 1, overflowY: "auto" }}>
            <GCCExplanation />
          </div>
        )}

        {activeTab === "terminal" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, height: "calc(100vh - 52px)" }}>
            {/* Path bar */}
            <div
              style={{
                background: "#0d0d0d",
                borderBottom: "1px solid #141414",
                padding: "0.35rem 1.5rem",
                fontSize: "0.65rem",
                color: "#444",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span style={{ color: "#ef4444" }}>user</span>
              <span>@</span>
              <span style={{ color: "#60a5fa" }}>greedlabs</span>
              <span>:</span>
              <span style={{ color: "#FFD700" }}>~/greedFiles</span>
              <span style={{ color: "#333", marginLeft: "auto" }}>
                [C: greedHunterDemo.c | GCC MinGW simulation]
              </span>
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <GCCTerminal />
            </div>
          </div>
        )}

        {activeTab === "analysis" && (
          <div style={{ flex: 1, overflowY: "auto", background: "#080808" }}>
            {/* Analysis header */}
            <div
              style={{
                background: "linear-gradient(90deg, #0a0000, #0a0a0a)",
                borderBottom: "1px solid #1e0000",
                padding: "1.5rem 2rem",
              }}
            >
              <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
                <div style={{ fontSize: "0.6rem", color: "#666", letterSpacing: "0.2em", marginBottom: "0.4rem" }}>
                  REFERENCE: What_is_GCC.pdf · greedHunterDemo.c · compile_greedHunterDemo.txt
                </div>
                <h1
                  style={{
                    color: "#fff",
                    margin: 0,
                    fontSize: "1.5rem",
                    fontWeight: 700,
                  }}
                >
                  Final Command Deep Dive
                </h1>
                <div style={{ color: "#555", fontSize: "0.75rem", marginTop: "0.25rem" }}>
                  gcc greedHunterDemo.c -o greedHunterDemo -g -fno-stack-protector -no-pie
                </div>
              </div>
            </div>
            <GCCAnalysis />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        style={{
          background: "#0a0a0a",
          borderTop: "1px solid #141414",
          padding: "0.5rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          fontSize: "0.58rem",
          color: "#333",
        }}
      >
        <span style={{ color: "#FFD700" }}>GCC</span>
        <span>GNU Compiler Collection — Free Software Foundation</span>
        <span style={{ marginLeft: "auto" }}>GreedHunter Academy · Binary Exploitation Lab</span>
      </footer>

      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #000000; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #ff0000; }

        .scroll-source { scrollbar-color: #2563eb #0a0a0a; scrollbar-width: thin; }
        .scroll-source::-webkit-scrollbar { width: 6px; height: 6px; }
        .scroll-source::-webkit-scrollbar-track { background: #0a0a0a; }
        .scroll-source::-webkit-scrollbar-thumb { background: #1d4ed8; border-radius: 3px; }
        .scroll-source::-webkit-scrollbar-thumb:hover { background: #3b82f6; }

        .scroll-file-terminal { scrollbar-color: #a78bfa #0b0b0b; scrollbar-width: thin; }
        .scroll-file-terminal::-webkit-scrollbar { width: 6px; height: 6px; }
        .scroll-file-terminal::-webkit-scrollbar-track { background: #0b0b0b; }
        .scroll-file-terminal::-webkit-scrollbar-thumb { background: #6d28d9; border-radius: 3px; }
        .scroll-file-terminal::-webkit-scrollbar-thumb:hover { background: #a78bfa; }

        .scroll-output-terminal { scrollbar-color: #f59e0b #0a0a0a; scrollbar-width: thin; }
        .scroll-output-terminal::-webkit-scrollbar { width: 6px; height: 6px; }
        .scroll-output-terminal::-webkit-scrollbar-track { background: #0a0a0a; }
        .scroll-output-terminal::-webkit-scrollbar-thumb { background: #b45309; border-radius: 3px; }
        .scroll-output-terminal::-webkit-scrollbar-thumb:hover { background: #f59e0b; }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
