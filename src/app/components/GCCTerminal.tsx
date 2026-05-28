import React, { useState, useRef, useEffect } from "react";
import { COMMANDS, EXE_HEX_OUTPUT, GREED_HUNTER_SOURCE, type CommandDef } from "./gccData";

function syntaxHighlight(code: string): React.ReactNode[] {
  const lines = code.split("\n");
  return lines.map((line, lineIndex) => {
    const parts: React.ReactNode[] = [];
    let remaining = line;
    let key = 0;

    const keywords = /\b(void|int|char|return|if|else|while|for|include|define|struct|typedef|extern|unsigned|long|short|signed)\b/g;
    const strings = /"([^"\\]|\\.)*"/g;
    const comments = /\/\/.*/g;
    const preprocessor = /^#\w+/;
    const numbers = /\b\d+\b/g;
    const functions = /\b(\w+)(?=\s*\()/g;

    if (preprocessor.test(remaining.trimStart())) {
      parts.push(
        <span key={key++} style={{ color: "#a78bfa" }}>
          {remaining}
        </span>
      );
    } else {
      const tokens: Array<{ start: number; end: number; type: string; text: string }> = [];

      for (const regex of [strings, comments, keywords, numbers, functions]) {
        regex.lastIndex = 0;
        let match;
        while ((match = regex.exec(remaining)) !== null) {
          tokens.push({
            start: match.index,
            end: match.index + match[0].length,
            type:
              regex === strings
                ? "string"
                : regex === comments
                ? "comment"
                : regex === keywords
                ? "keyword"
                : regex === numbers
                ? "number"
                : "function",
            text: match[0],
          });
        }
      }

      tokens.sort((a, b) => a.start - b.start);
      const merged: typeof tokens = [];
      for (const tok of tokens) {
        if (merged.length === 0 || tok.start >= merged[merged.length - 1].end) {
          merged.push(tok);
        }
      }

      let cursor = 0;
      for (const tok of merged) {
        if (tok.start > cursor) {
          parts.push(
            <span key={key++} style={{ color: "#e5e5e5" }}>
              {remaining.slice(cursor, tok.start)}
            </span>
          );
        }
        const color =
          tok.type === "string"
            ? "#86efac"
            : tok.type === "comment"
            ? "#6b7280"
            : tok.type === "keyword"
            ? "#FFD700"
            : tok.type === "number"
            ? "#fb923c"
            : "#60a5fa";
        parts.push(
          <span key={key++} style={{ color }}>
            {tok.text}
          </span>
        );
        cursor = tok.end;
      }
      if (cursor < remaining.length) {
        parts.push(
          <span key={key++} style={{ color: "#e5e5e5" }}>
            {remaining.slice(cursor)}
          </span>
        );
      }
    }

    return (
      <div key={lineIndex} style={{ display: "flex", minHeight: "1.4em" }}>
        <span
          style={{
            color: "#444",
            userSelect: "none",
            minWidth: "2.5rem",
            textAlign: "right",
            paddingRight: "1rem",
            fontSize: "0.7rem",
            lineHeight: "1.4em",
          }}
        >
          {lineIndex + 1}
        </span>
        <span style={{ flex: 1 }}>{parts.length > 0 ? parts : " "}</span>
      </div>
    );
  });
}

function asmHighlight(code: string): React.ReactNode[] {
  return code.split("\n").map((line, i) => {
    let color = "#e5e5e5";
    if (line.startsWith("\t.")) color = "#a78bfa";
    else if (line.startsWith(".L") || line.trim().endsWith(":")) color = "#FFD700";
    else if (line.startsWith("\t;") || line.includes(";")) {
      const parts = line.split(";");
      return (
        <div key={i} style={{ display: "flex", minHeight: "1.4em" }}>
          <span style={{ color: "#888", userSelect: "none", minWidth: "2.5rem", textAlign: "right", paddingRight: "1rem", fontSize: "0.7rem", lineHeight: "1.4em" }}>{i + 1}</span>
          <span>
            <span style={{ color: "#e5e5e5" }}>{parts[0]}</span>
            <span style={{ color: "#6b7280" }}>; {parts.slice(1).join(";")}</span>
          </span>
        </div>
      );
    }

    const mnemonics = /\b(push|pop|mov|movq|movl|movb|lea|leaq|call|ret|nop|sub|subq|add|xor|and|or|jmp|je|jne|jl|jg|cmp|test|leave|push|endbr64)\b/;
    const registers = /(%[a-z0-9]+)/g;

    if (line.startsWith("\t") && !line.startsWith("\t.")) {
      const parts: React.ReactNode[] = [];
      let remaining = line;
      let key = 0;

      const regMatches: Array<{ start: number; end: number; text: string }> = [];
      registers.lastIndex = 0;
      let m;
      while ((m = registers.exec(remaining)) !== null) {
        regMatches.push({ start: m.index, end: m.index + m[0].length, text: m[0] });
      }

      const mnemMatch = mnemonics.exec(remaining);
      const allTokens = [...regMatches];
      if (mnemMatch) allTokens.push({ start: mnemMatch.index, end: mnemMatch.index + mnemMatch[0].length, text: mnemMatch[0] });
      allTokens.sort((a, b) => a.start - b.start);

      const merged: typeof allTokens = [];
      for (const tok of allTokens) {
        if (merged.length === 0 || tok.start >= merged[merged.length - 1].end) merged.push(tok);
      }

      let cursor = 0;
      for (const tok of merged) {
        if (tok.start > cursor) {
          parts.push(<span key={key++} style={{ color: "#ccc" }}>{remaining.slice(cursor, tok.start)}</span>);
        }
        const isMnem = mnemMatch && tok.text === mnemMatch[0] && tok.start === mnemMatch.index;
        parts.push(<span key={key++} style={{ color: isMnem ? "#ef4444" : "#60a5fa" }}>{tok.text}</span>);
        cursor = tok.end;
      }
      if (cursor < remaining.length) parts.push(<span key={key++} style={{ color: "#ccc" }}>{remaining.slice(cursor)}</span>);

      return (
        <div key={i} style={{ display: "flex", minHeight: "1.4em" }}>
          <span style={{ color: "#444", userSelect: "none", minWidth: "2.5rem", textAlign: "right", paddingRight: "1rem", fontSize: "0.7rem", lineHeight: "1.4em" }}>{i + 1}</span>
          <span>{parts}</span>
        </div>
      );
    }

    return (
      <div key={i} style={{ display: "flex", minHeight: "1.4em" }}>
        <span style={{ color: "#444", userSelect: "none", minWidth: "2.5rem", textAlign: "right", paddingRight: "1rem", fontSize: "0.7rem", lineHeight: "1.4em" }}>{i + 1}</span>
        <span style={{ color }}>{line || " "}</span>
      </div>
    );
  });
}

function hexHighlight(code: string): React.ReactNode[] {
  return code.split("\n").map((line, i) => {
    if (line.startsWith("  ")) {
      const colonIdx = line.indexOf(":");
      if (colonIdx > -1) {
        const addr = line.slice(0, colonIdx + 1);
        const rest = line.slice(colonIdx + 1);
        const commentIdx = rest.indexOf(";");
        const hex = commentIdx > -1 ? rest.slice(0, commentIdx) : rest;
        const comment = commentIdx > -1 ? rest.slice(commentIdx) : "";

        const hexParts = hex.split(/(\s+)/).map((p, j) =>
          /^[0-9a-f]+$/.test(p.trim()) && p.trim().length > 1 ? (
            <span key={j} style={{ color: "#60a5fa" }}>{p}</span>
          ) : /^[a-z]+$/.test(p.trim()) && p.trim().length > 1 ? (
            <span key={j} style={{ color: "#ef4444" }}>{p}</span>
          ) : (
            <span key={j} style={{ color: "#ccc" }}>{p}</span>
          )
        );

        return (
          <div key={i} style={{ display: "flex", minHeight: "1.4em" }}>
            <span style={{ color: "#444", userSelect: "none", minWidth: "2.5rem", textAlign: "right", paddingRight: "1rem", fontSize: "0.7rem", lineHeight: "1.4em" }}>{i + 1}</span>
            <span>
              <span style={{ color: "#FFD700" }}>{addr}</span>
              {hexParts}
              <span style={{ color: "#6b7280" }}>{comment}</span>
            </span>
          </div>
        );
      }
    }

    return (
      <div key={i} style={{ display: "flex", minHeight: "1.4em" }}>
        <span style={{ color: "#444", userSelect: "none", minWidth: "2.5rem", textAlign: "right", paddingRight: "1rem", fontSize: "0.7rem", lineHeight: "1.4em" }}>{i + 1}</span>
        <span style={{ color: line.startsWith("00") ? "#86efac" : "#ccc" }}>{line || " "}</span>
      </div>
    );
  });
}

type FileTabId = "preprocess" | "assembly" | "object" | "executable";
type ScrollState = { hasOverflow: boolean; atTop: boolean; atBottom: boolean };

function formatHexDump(buffer: ArrayBuffer, maxBytes = 768): string {
  const bytes = new Uint8Array(buffer);
  const total = bytes.length;
  const length = Math.min(total, maxBytes);
  const lines: string[] = ["ELF 64-bit LSB relocatable object", ""];

  for (let i = 0; i < length; i += 16) {
    const chunk = bytes.slice(i, i + 16);
    const hex = Array.from(chunk)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join(" ");
    const ascii = Array.from(chunk)
      .map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : "."))
      .join("");
    lines.push(`  ${i.toString(16).padStart(8, "0")}: ${hex.padEnd(47, " ")}; ${ascii}`);
  }

  if (total > length) {
    lines.push(`... (${total - length} bytes more)`);
  }

  return lines.join("\n");
}

function getFileTabFromName(name: string): FileTabId {
  const lower = name.toLowerCase();
  if (lower.endsWith(".i") || lower.endsWith(".txt")) return "preprocess";
  if (lower.endsWith(".s")) return "assembly";
  if (lower.endsWith(".o")) return "object";
  return "executable";
}

function computeScrollState(el: HTMLDivElement | null): ScrollState {
  if (!el) return { hasOverflow: false, atTop: true, atBottom: true };
  const maxScrollTop = Math.max(0, el.scrollHeight - el.clientHeight);
  return {
    hasOverflow: maxScrollTop > 1,
    atTop: el.scrollTop <= 1,
    atBottom: el.scrollTop >= maxScrollTop - 1,
  };
}

const ASSEMBLY_URL = new URL("../../imports/greedHunterDemo.s", import.meta.url).toString();
const PREPROCESSED_URL = new URL("../../imports/greedHunterDemoLibraryExpansion.txt", import.meta.url).toString();
const OBJECT_FILE_URL = new URL("../../imports/greedHunterDemo.o", import.meta.url).toString();
const MAX_VISIBLE_LINES = 45;
const TERMINAL_BODY_HEIGHT = "min(810px, 45vh)";
const OUTPUT_CHUNK_SIZE = 40;
const OUTPUT_INTERVAL_MS = 4;

function OutputHighlight({ content, type }: { content: string; type: string }) {
  const lines = content.split("\n");
  return (
    <>
      {lines.map((line, i) => {
        let color = "#ccc";
        if (line.startsWith("$")) color = "#FFD700";
        else if (line.includes("successful") || line.includes("[+]")) color = "#86efac";
        else if (line.includes("⚠") || line.includes("DISABLED") || line.includes("VULNERABLE")) color = "#ef4444";
        else if (line.startsWith("  →") || line.startsWith("    →")) color = "#60a5fa";
        else if (line.startsWith("  ") && line.includes(":")) {
          const [label, ...rest] = line.split(":");
          return (
            <div key={i} style={{ display: "flex", minHeight: "1.4em" }}>
              <span style={{ color: "#444", userSelect: "none", minWidth: "2.5rem", textAlign: "right", paddingRight: "1rem", fontSize: "0.7rem", lineHeight: "1.4em" }}>{i + 1}</span>
              <span>
                <span style={{ color: "#999" }}>{label}:</span>
                <span style={{ color: "#FFD700" }}>{rest.join(":")}</span>
              </span>
            </div>
          );
        }
        return (
          <div key={i} style={{ display: "flex", minHeight: "1.4em" }}>
            <span style={{ color: "#444", userSelect: "none", minWidth: "2.5rem", textAlign: "right", paddingRight: "1rem", fontSize: "0.7rem", lineHeight: "1.4em" }}>{i + 1}</span>
            <span style={{ color }}>{line || " "}</span>
          </div>
        );
      })}
    </>
  );
}

export function GCCTerminal() {
  const [activeCmd, setActiveCmd] = useState<CommandDef | null>(null);
  const [activeFileTab, setActiveFileTab] = useState<FileTabId>("preprocess");
  const [isRunning, setIsRunning] = useState(false);
  const [awaitingInput, setAwaitingInput] = useState(false);
  const [displayedOutput, setDisplayedOutput] = useState("");
  const [inputVal, setInputVal] = useState("");
  const [assemblyText, setAssemblyText] = useState("Loading assembly...");
  const [preprocessedText, setPreprocessedText] = useState("Loading preprocessed output...");
  const [objectHex, setObjectHex] = useState("Loading object file...");
  const [generatedFileIds, setGeneratedFileIds] = useState<FileTabId[]>([]);
  const [fileScrollState, setFileScrollState] = useState<ScrollState>({ hasOverflow: false, atTop: true, atBottom: true });
  const [outputScrollState, setOutputScrollState] = useState<ScrollState>({ hasOverflow: false, atTop: true, atBottom: true });
  const outputRef = useRef<HTMLDivElement>(null);
  const fileScrollRef = useRef<HTMLDivElement>(null);
  const fileScrollPositions = useRef<Record<string, number>>({});
  const terminalHistory = useRef<string[]>([]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
      setOutputScrollState(computeScrollState(outputRef.current));
    }
  }, [displayedOutput]);

  useEffect(() => {
    let cancelled = false;

    async function loadObjectFile() {
      try {
        const response = await fetch(OBJECT_FILE_URL);
        const buffer = await response.arrayBuffer();
        if (!cancelled) setObjectHex(formatHexDump(buffer));
      } catch (error) {
        if (!cancelled) setObjectHex("Unable to load object file.");
      }
    }

    loadObjectFile();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadTextFiles() {
      try {
        const [assemblyResponse, preprocessedResponse] = await Promise.all([
          fetch(ASSEMBLY_URL),
          fetch(PREPROCESSED_URL),
        ]);
        const [assembly, preprocessed] = await Promise.all([
          assemblyResponse.text(),
          preprocessedResponse.text(),
        ]);
        if (!cancelled) {
          setAssemblyText(assembly.trimEnd());
          setPreprocessedText(preprocessed.trimEnd());
        }
      } catch (error) {
        if (!cancelled) {
          setAssemblyText("Unable to load assembly output.");
          setPreprocessedText("Unable to load preprocessed output.");
        }
      }
    }

    loadTextFiles();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (fileScrollRef.current) {
      fileScrollRef.current.scrollTop = fileScrollPositions.current[activeFileTab] ?? 0;
      setFileScrollState(computeScrollState(fileScrollRef.current));
    }
  }, [activeFileTab]);

  useEffect(() => {
    if (!outputRef.current) return;
    const frame = requestAnimationFrame(() => {
      setOutputScrollState(computeScrollState(outputRef.current));
    });
    return () => cancelAnimationFrame(frame);
  }, [displayedOutput]);

  const fileTabs: Array<{ id: FileTabId; label: string; type: string; content: string }> = [
    { id: "preprocess", label: "greedHunterDemo.i", type: "preprocessed", content: preprocessedText },
    { id: "assembly", label: "greedHunterDemo.s", type: "assembly", content: assemblyText },
    { id: "object", label: "greedHunterDemo.o", type: "object", content: objectHex },
    { id: "executable", label: "greedHunterDemo.exe", type: "executable", content: EXE_HEX_OUTPUT },
  ];

  const activeFile = fileTabs.find((tab) => tab.id === activeFileTab) ?? fileTabs[0];
  const generatedFileSet = new Set(generatedFileIds);
  const isActiveFileGenerated = generatedFileSet.has(activeFile.id);
  const activeFileContent = isActiveFileGenerated
    ? activeFile.content
    : `Run a command to generate ${activeFile.label}.`;
  const fileLineCount = activeFileContent ? activeFileContent.split("\n").length : 0;
  const outputLineCount = displayedOutput ? displayedOutput.split("\n").length : 0;

  useEffect(() => {
    if (!fileScrollRef.current) return;
    const frame = requestAnimationFrame(() => {
      setFileScrollState(computeScrollState(fileScrollRef.current));
    });
    return () => cancelAnimationFrame(frame);
  }, [activeFileContent]);

  function renderFileContent(content: string, type: string) {
    if (type === "assembly") return asmHighlight(content);
    if (type === "executable" || type === "object") return hexHighlight(content);
    return syntaxHighlight(content);
  }

  function scrollFileToBottom() {
    if (fileScrollRef.current) {
      fileScrollRef.current.scrollTo({ top: fileScrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }

  function scrollFileToTop() {
    if (fileScrollRef.current) {
      fileScrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function scrollOutputToBottom() {
    if (outputRef.current) {
      outputRef.current.scrollTo({ top: outputRef.current.scrollHeight, behavior: "smooth" });
    }
  }

  function scrollOutputToTop() {
    if (outputRef.current) {
      outputRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function markGeneratedFile(cmd: CommandDef) {
    const fileName = cmd.generatedFile?.name;
    if (!fileName) return;
    const tabId = getFileTabFromName(fileName);
    setGeneratedFileIds((prev) => (prev.includes(tabId) ? prev : [...prev, tabId]));
  }

  function runCommand(cmd: CommandDef) {
    if (isRunning) return;
    setIsRunning(true);
    setAwaitingInput(false);
    setActiveCmd(cmd);
    setDisplayedOutput("");
    setInputVal("");

    if (cmd.generatedFile?.name) {
      setActiveFileTab(getFileTabFromName(cmd.generatedFile.name));
    }

    terminalHistory.current.push(cmd.command);
    const prompt = cmd.interactive?.prompt ?? "";
    const fullOutput = `user@greedlabs:~/greedFiles$ ${cmd.command}\n\n${cmd.output}${prompt}`;
    let i = 0;
    const chunkSize = OUTPUT_CHUNK_SIZE;
    const interval = setInterval(() => {
      i += chunkSize;
      setDisplayedOutput(fullOutput.slice(0, i));
      if (i >= fullOutput.length) {
        setDisplayedOutput(fullOutput);
        clearInterval(interval);
        if (cmd.interactive) {
          setAwaitingInput(true);
        } else {
          setIsRunning(false);
          markGeneratedFile(cmd);
        }
      }
    }, OUTPUT_INTERVAL_MS);
  }

  function handleInputSubmit() {
    if (awaitingInput && activeCmd?.interactive) {
      const tail = activeCmd.interactive.tailTemplate.replace("{input}", inputVal);
      setDisplayedOutput((prev) => `${prev}${inputVal}${tail}`);
      setAwaitingInput(false);
      setIsRunning(false);
      markGeneratedFile(activeCmd);
      setInputVal("");
      return;
    }

    const trimmed = inputVal.trim();
    if (!trimmed) return;
    const found = COMMANDS.find((c) => c.command === trimmed);
    if (found) runCommand(found);
    else {
      setDisplayedOutput(
        `user@greedlabs:~/greedFiles$ ${inputVal}\n` +
          `bash: ${trimmed.split(" ")[0]}: command not found\n`
      );
      setActiveCmd(null);
      setIsRunning(false);
      setAwaitingInput(false);
    }
    setInputVal("");
  }

  return (
    <div style={{ fontFamily: "'JetBrains Mono', monospace", display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Toolbar */}
      <div
        style={{
          background: "#0d0d0d",
          borderBottom: "1px solid #1a1a1a",
          padding: "0.6rem 1.5rem",
          display: "flex",
          alignItems: "center",
          gap: "1rem",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <span style={{ color: "#ef4444", fontSize: "0.65rem", letterSpacing: "0.15em" }}>
            GREEDFILES/
          </span>
          <span style={{ color: "#FFD700", fontSize: "0.65rem" }}>greedHunterDemo.c</span>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: "0.4rem" }}>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ef4444", display: "inline-block" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f59e0b", display: "inline-block" }} />
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
        </div>
      </div>

      {/* Main dual pane */}
      <div style={{ display: "flex", flex: 1, minHeight: 0, overflow: "hidden" }}>
        {/* LEFT: Code Pane */}
        <div
          style={{
            width: "45%",
            borderRight: "1px solid #1a1a1a",
            display: "flex",
            flexDirection: "column",
            background: "#0a0a0a",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background: "#111",
              borderBottom: "1px solid #1a1a1a",
              padding: "0.4rem 1rem",
              fontSize: "0.65rem",
              color: "#666",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ color: "#FFD700" }}>◈</span>
            greedHunterDemo.c
            <span
              style={{
                marginLeft: "auto",
                background: "rgba(239,68,68,0.15)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#ef4444",
                padding: "0.1rem 0.4rem",
                borderRadius: "2px",
                fontSize: "0.6rem",
              }}
            >
              C SOURCE
            </span>
          </div>
          <div
            className="scroll-source"
            style={{
              flex: 1,
              overflow: "auto",
              padding: "1rem 0.5rem",
              fontSize: "0.8rem",
              lineHeight: "1.4em",
            }}
          >
            {syntaxHighlight(GREED_HUNTER_SOURCE)}
          </div>
        </div>

        {/* RIGHT: File + Output Panes */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: "#080808",
            overflow: "hidden",
          }}
        >
          {/* Code terminals */}
          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              background: "#0b0b0b",
              borderBottom: "1px solid #1a1a1a",
            }}
          >
            <div
              style={{
                background: "#111",
                borderBottom: "1px solid #1a1a1a",
                padding: "0 1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                flexWrap: "wrap",
              }}
            >
              <span style={{ color: "#555", fontSize: "0.6rem", letterSpacing: "0.15em" }}>
                CODE TERMINALS
              </span>
              {fileTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFileTab(tab.id)}
                  style={{
                    background: "transparent",
                    border: "none",
                    borderBottom: activeFileTab === tab.id ? "2px solid #a78bfa" : "2px solid transparent",
                    color: activeFileTab === tab.id ? "#a78bfa" : generatedFileSet.has(tab.id) ? "#777" : "#444",
                    padding: "0.5rem 0.6rem",
                    cursor: "pointer",
                    fontSize: "0.65rem",
                    fontFamily: "'JetBrains Mono', monospace",
                    letterSpacing: "0.05em",
                  }}
                >
                  {tab.label}
                  <span style={{ marginLeft: "0.35rem", color: generatedFileSet.has(tab.id) ? "#22c55e" : "#444" }}>
                    ●
                  </span>
                </button>
              ))}
              <div style={{ marginLeft: "auto", fontSize: "0.6rem", color: "#333" }}>
                {activeFile.label}
                {!isActiveFileGenerated && <span style={{ color: "#555" }}> (pending)</span>}
              </div>
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
              <div
                ref={fileScrollRef}
                className="scroll-file-terminal"
                onScroll={() => {
                  if (fileScrollRef.current) {
                    fileScrollPositions.current[activeFileTab] = fileScrollRef.current.scrollTop;
                    setFileScrollState(computeScrollState(fileScrollRef.current));
                  }
                }}
                style={{
                  height: TERMINAL_BODY_HEIGHT,
                  overflow: "auto",
                  padding: "1rem 0.5rem",
                  fontSize: "0.78rem",
                  lineHeight: "1.4em",
                }}
              >
                <div
                  style={{
                    color: "#555",
                    fontSize: "0.65rem",
                    marginBottom: "0.75rem",
                    padding: "0 0.5rem",
                    letterSpacing: "0.1em",
                  }}
                >
                  {activeFile.type === "assembly"
                    ? "x86-64 AT&T Assembly — GNU Assembler syntax"
                    : activeFile.type === "object"
                    ? "Relocatable Object — ELF header + hex view"
                    : activeFile.type === "executable"
                    ? "Executable — Hexdump + Disassembly"
                    : "Preprocessed C — Expanded source"}
                </div>
                {renderFileContent(
                  activeFileContent,
                  isActiveFileGenerated ? activeFile.type : "preprocessed"
                )}
              </div>
              {isActiveFileGenerated && fileScrollState.hasOverflow && !fileScrollState.atTop && (
                <button
                  onClick={scrollFileToTop}
                  style={{
                    position: "absolute",
                    right: "0.6rem",
                    top: "0.6rem",
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    border: "1px solid #2a2a2a",
                    background: "rgba(0,0,0,0.6)",
                    color: "#B7A3D5",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                  title="Scroll to top"
                  aria-label="Scroll to top"
                >
                  ↑
                </button>
              )}
              {isActiveFileGenerated && fileScrollState.hasOverflow && !fileScrollState.atBottom && (
                <button
                  onClick={scrollFileToBottom}
                  style={{
                    position: "absolute",
                    right: "0.6rem",
                    bottom: "0.6rem",
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    border: "1px solid #2a2a2a",
                    background: "rgba(0,0,0,0.6)",
                    color: "#B7A3D5",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                  title="Scroll to bottom"
                  aria-label="Scroll to bottom"
                >
                  ↓
                </button>
              )}
            </div>
          </div>

          {/* Output terminal */}
          <div
            style={{
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              background: "#080808",
            }}
          >
            <div
              style={{
                background: "#111",
                borderBottom: "1px solid #1a1a1a",
                padding: "0 1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span style={{ color: "#FFD700", fontSize: "0.65rem", letterSpacing: "0.1em" }}>
                OUTPUT TERMINAL
              </span>
              <div style={{ marginLeft: "auto", fontSize: "0.6rem", color: "#333" }}>
                {awaitingInput ? (
                  <span style={{ color: "#f59e0b" }}>● waiting input</span>
                ) : isRunning ? (
                  <span style={{ color: "#FFD700" }}>● running</span>
                ) : null}
              </div>
            </div>

            <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
              <div
                ref={outputRef}
                className="scroll-output-terminal"
                onScroll={() => {
                  if (outputRef.current) {
                    setOutputScrollState(computeScrollState(outputRef.current));
                  }
                }}
                style={{
                  height: TERMINAL_BODY_HEIGHT,
                  overflow: "auto",
                  padding: "1rem 0.5rem",
                  fontSize: "0.78rem",
                  lineHeight: "1.4em",
                }}
              >
                {activeCmd || displayedOutput ? (
                  <OutputHighlight content={displayedOutput} type="terminal" />
                ) : (
                  <div style={{ color: "#333", padding: "2rem 1rem", textAlign: "center" }}>
                    <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>$_</div>
                    <div style={{ fontSize: "0.75rem", letterSpacing: "0.1em" }}>
                      Select a command below to execute
                    </div>
                  </div>
                )}
              </div>
              {outputScrollState.hasOverflow && !outputScrollState.atTop && (
                <button
                  onClick={scrollOutputToTop}
                  style={{
                    position: "absolute",
                    right: "0.6rem",
                    top: "0.6rem",
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    border: "1px solid #2a2a2a",
                    background: "rgba(0,0,0,0.6)",
                    color: "#FFD700",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                  title="Scroll to top"
                  aria-label="Scroll to top"
                >
                  ↑
                </button>
              )}
              {outputScrollState.hasOverflow && !outputScrollState.atBottom && (
                <button
                  onClick={scrollOutputToBottom}
                  style={{
                    position: "absolute",
                    right: "0.6rem",
                    bottom: "0.6rem",
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    border: "1px solid #2a2a2a",
                    background: "rgba(0,0,0,0.6)",
                    color: "#FFD700",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                  title="Scroll to bottom"
                  aria-label="Scroll to bottom"
                >
                  ↓
                </button>
              )}
            </div>

            {/* Command input bar */}
            <div
              style={{
                background: "#0d0d0d",
                borderTop: "1px solid #1a1a1a",
                padding: "0.5rem 1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span style={{ color: "#FFD700", fontSize: "0.75rem", flexShrink: 0 }}>
                {awaitingInput ? ">" : "$"}
              </span>
              {awaitingInput && (
                <span style={{ color: "#f59e0b", fontSize: "0.6rem" }}>
                  stdin
                </span>
              )}
              <input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleInputSubmit();
                }}
                disabled={isRunning && !awaitingInput}
                placeholder={
                  awaitingInput
                    ? "type the username to continue..."
                    : "type a gcc command or click below..."
                }
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "#e5e5e5",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.75rem",
                  opacity: isRunning && !awaitingInput ? 0.5 : 1,
                }}
              />
              {isRunning && !awaitingInput && (
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#FFD700",
                    animation: "pulse 0.8s infinite",
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Command buttons */}
      <div
        style={{
          background: "#0a0a0a",
          borderTop: "1px solid #1a1a1a",
          padding: "0.75rem 1rem",
        }}
      >
        <div style={{ fontSize: "0.6rem", color: "#444", letterSpacing: "0.15em", marginBottom: "0.5rem" }}>
          QUICK EXECUTE — CLICK TO RUN
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {COMMANDS.map((cmd) => (
            <button
              key={cmd.id}
              onClick={() => {
                setInputVal(cmd.command);
                runCommand(cmd);
              }}
              disabled={isRunning}
              style={{
                background:
                  activeCmd?.id === cmd.id
                    ? `${cmd.stageColor}22`
                    : "rgba(255,255,255,0.03)",
                border: `1px solid ${activeCmd?.id === cmd.id ? cmd.stageColor : "#2a2a2a"}`,
                color: activeCmd?.id === cmd.id ? cmd.stageColor : "#777",
                padding: "0.4rem 0.85rem",
                borderRadius: "3px",
                cursor: isRunning ? "not-allowed" : "pointer",
                fontSize: "0.7rem",
                fontFamily: "'JetBrains Mono', monospace",
                opacity: isRunning && activeCmd?.id !== cmd.id ? 0.4 : 1,
                transition: "all 0.15s",
              }}
            >
              <span style={{ marginRight: "0.4rem", opacity: 0.6 }}>{cmd.stage.split(":")[0]}</span>
              {cmd.label}
            </button>
          ))}
        </div>
      </div>

      {/* Command explanation */}
      {activeCmd && (
        <div
          style={{
            background: "#0d0d0d",
            borderTop: "1px solid #1a1a1a",
            padding: "1rem 1.5rem",
          }}
        >
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <div style={{ flex: 2, minWidth: "300px" }}>
              <div
                style={{
                  fontSize: "0.6rem",
                  color: activeCmd.stageColor,
                  letterSpacing: "0.15em",
                  marginBottom: "0.4rem",
                }}
              >
                {activeCmd.stage}
              </div>
              <div
                style={{
                  background: "#111",
                  border: `1px solid #2a2a2a`,
                  borderRadius: "3px",
                  padding: "0.5rem 0.75rem",
                  color: "#FFD700",
                  fontSize: "0.75rem",
                  marginBottom: "0.5rem",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-all",
                }}
              >
                {activeCmd.command}
              </div>
              <p style={{ color: "#888", fontSize: "0.75rem", lineHeight: 1.6, margin: 0 }}>
                {activeCmd.description}
              </p>
            </div>
            <div style={{ flex: 1, minWidth: "200px" }}>
              <div
                style={{
                  fontSize: "0.6rem",
                  color: "#555",
                  letterSpacing: "0.15em",
                  marginBottom: "0.4rem",
                }}
              >
                FLAGS
              </div>
              {activeCmd.flags.map((f, i) => (
                <div key={i} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.25rem" }}>
                  <span
                    style={{
                      background: "rgba(255,215,0,0.1)",
                      border: "1px solid rgba(255,215,0,0.2)",
                      color: "#FFD700",
                      padding: "0.1rem 0.4rem",
                      borderRadius: "2px",
                      fontSize: "0.65rem",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {f.flag}
                  </span>
                  <span style={{ color: "#666", fontSize: "0.7rem", lineHeight: 1.4 }}>
                    {f.meaning}
                  </span>
                </div>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: "200px" }}>
              <div
                style={{
                  fontSize: "0.6rem",
                  color: "#555",
                  letterSpacing: "0.15em",
                  marginBottom: "0.4rem",
                }}
              >
                PROCESS FLOW
              </div>
              {activeCmd.processSteps.map((step, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: "0.68rem",
                    color: "#777",
                    marginBottom: "0.2rem",
                    display: "flex",
                    gap: "0.35rem",
                  }}
                >
                  <span style={{ color: activeCmd.stageColor }}>›</span>
                  {step.replace(/^\d+\.\s/, "")}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
