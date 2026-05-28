const FINAL_CMD = "gcc greedHunterDemo.c -o greedHunterDemo -g -fno-stack-protector -no-pie";

const flags = [
  {
    flag: "-o greedHunterDemo",
    color: "#FFD700",
    title: "Output File Name",
    description:
      "Specifies the name of the final executable. Without -o, GCC defaults to a.out on Linux or a.exe on MinGW/Windows. With -o greedHunterDemo, the compiler names the binary greedHunterDemo (or greedHunterDemo.exe on Windows).",
    technical:
      "This flag is passed to the linker (ld). The linker writes the final ELF/PE binary to this path after combining all object files and resolving library symbols.",
    security: null,
    securityLevel: null,
  },
  {
    flag: "-g",
    color: "#60a5fa",
    title: "Debug Symbols (DWARF)",
    description:
      "Instructs GCC to embed debugging information into the binary. On Linux this uses the DWARF format; on Windows (MinGW) it uses DWARF or PDB. Debug symbols map machine code addresses back to source file line numbers, variable names, and function signatures.",
    technical:
      "Debug info is stored in the .debug_info, .debug_line, and .debug_abbrev ELF sections. GDB, LLDB, and pwndbg use these sections to display source-level context during debugging. pwndbg's disassemble command benefits from -g to show C source alongside assembly.",
    security: "Essential for binary exploitation analysis — allows GDB to show source code alongside disassembly. Without -g, attackers work with raw addresses only.",
    securityLevel: "info",
  },
  {
    flag: "-fno-stack-protector",
    color: "#ef4444",
    title: "Disable Stack Canary",
    description:
      "Disables GCC's stack smashing protection (SSP). By default, GCC inserts a stack canary: a random value placed between local variables and the return address on the stack. Before a function returns, the canary is checked — if it changed, the program aborts.",
    technical:
      "Without this flag, GCC would add code like: mov %fs:0x28, %rax (load canary from TLS) and xor %fs:0x28, %rax / jne __stack_chk_fail. With -fno-stack-protector, none of this protective code is emitted, leaving the return address directly overwritable.",
    security:
      "CRITICAL: greedHunterDemo.c has char username[20] with scanf(\"%s\", username) — no bounds check. If the user types >20 bytes, the buffer overflows and overwrites the return address. Without the stack canary, this overflow goes undetected and execution can be hijacked.",
    securityLevel: "critical",
  },
  {
    flag: "-no-pie",
    color: "#f59e0b",
    title: "Disable PIE (Position Independent Executable)",
    description:
      "Disables Position Independent Executable mode. By default, modern GCC produces PIE binaries that the OS loader places at a random address each run (ASLR — Address Space Layout Randomization). With -no-pie, the binary is loaded at a fixed base address (0x400000 on Linux x86-64).",
    technical:
      "PIE requires all code to use PC-relative addressing (lea 0x..(%rip), %rax). Non-PIE code can use absolute addresses (mov $0x401060, %rdi). With -no-pie, the entry point is always at a predictable address like 0x401060, and all function addresses are fixed.",
    security:
      "ASLR bypass: Without -no-pie, every run places the binary at a different address, making return-address attacks harder. -no-pie gives the attacker a stable, predictable address space — student_login() is always at the same address, making ret2win exploits straightforward.",
    securityLevel: "critical",
  },
];

const comparisonRows = [
  { mitigation: "Stack Canary", defaultState: "ENABLED", thisCmd: "DISABLED (-fno-stack-protector)", impact: "Buffer overflow detection removed" },
  { mitigation: "PIE / ASLR", defaultState: "ENABLED", thisCmd: "DISABLED (-no-pie)", impact: "Fixed memory addresses — predictable layout" },
  { mitigation: "Debug Symbols", defaultState: "STRIPPED", thisCmd: "INCLUDED (-g)", impact: "Source-level debugger access" },
  { mitigation: "NX (No-Execute)", defaultState: "ENABLED", thisCmd: "ENABLED (default)", impact: "Stack memory non-executable" },
  { mitigation: "RELRO", defaultState: "Full RELRO", thisCmd: "Partial RELRO", impact: "GOT partially writable" },
];

export function GCCAnalysis() {
  return (
    <div style={{ fontFamily: "'JetBrains Mono', monospace", padding: "2.5rem 2rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ fontSize: "0.65rem", color: "#ef4444", letterSpacing: "0.2em", marginBottom: "0.5rem" }}>
            ▸ DEEP DIVE ANALYSIS — FINAL COMMAND
          </div>
          <h2 style={{ color: "#fff", margin: "0 0 0.5rem 0" }}>
            Command Breakdown
          </h2>
          <div
            style={{
              background: "#111",
              border: "1px solid #2a2a2a",
              borderLeft: "4px solid #ef4444",
              borderRadius: "4px",
              padding: "0.75rem 1.25rem",
              color: "#FFD700",
              fontSize: "0.85rem",
              wordBreak: "break-all",
            }}
          >
            {FINAL_CMD}
          </div>
        </div>

        {/* Overview */}
        <div
          style={{
            background: "#111",
            border: "1px solid #1a1a1a",
            borderRadius: "6px",
            padding: "1.5rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ fontSize: "0.65rem", color: "#666", letterSpacing: "0.15em", marginBottom: "0.75rem" }}>OVERVIEW</div>
          <p style={{ color: "#bbb", fontSize: "0.83rem", lineHeight: 1.75, margin: 0 }}>
            This command is the standard compilation recipe used in binary exploitation labs and CTF challenges. It compiles{" "}
            <span style={{ color: "#FFD700" }}>greedHunterDemo.c</span> into a fully linked executable with three critical security mitigations deliberately disabled. The resulting binary is intentionally vulnerable — it is designed to be studied with GDB, pwndbg, or pwntools to demonstrate stack buffer overflow exploitation techniques.
          </p>
          <p style={{ color: "#bbb", fontSize: "0.83rem", lineHeight: 1.75, margin: "0.75rem 0 0 0" }}>
            The vulnerability is in <span style={{ color: "#ef4444" }}>student_login()</span>: the buffer{" "}
            <span style={{ color: "#FFD700" }}>username[20]</span> is read with{" "}
            <span style={{ color: "#ef4444" }}>scanf("%s", username)</span> which has no length limit. An attacker can type more than 20 bytes to overflow the buffer, overwrite the saved return address on the stack, and redirect execution to{" "}
            <span style={{ color: "#86efac" }}>admin_panel()</span> — which is never called normally.
          </p>
        </div>

        {/* Flag breakdown */}
        <div style={{ fontSize: "0.65rem", color: "#666", letterSpacing: "0.15em", marginBottom: "1rem" }}>
          FLAG-BY-FLAG BREAKDOWN
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2.5rem" }}>
          {flags.map((f) => (
            <div
              key={f.flag}
              style={{
                background: "#111",
                border: "1px solid #1e1e1e",
                borderLeft: `4px solid ${f.color}`,
                borderRadius: "6px",
                padding: "1.25rem 1.5rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
                <div style={{ flex: "0 0 auto" }}>
                  <div
                    style={{
                      background: `${f.color}18`,
                      border: `1px solid ${f.color}`,
                      color: f.color,
                      padding: "0.25rem 0.6rem",
                      borderRadius: "3px",
                      fontSize: "0.75rem",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {f.flag}
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#fff", fontSize: "0.85rem", fontWeight: 700, marginBottom: "0.4rem" }}>
                    {f.title}
                  </div>
                  <p style={{ color: "#999", fontSize: "0.78rem", lineHeight: 1.65, margin: "0 0 0.6rem 0" }}>
                    {f.description}
                  </p>
                  <div
                    style={{
                      background: "#0d0d0d",
                      border: "1px solid #1a1a1a",
                      borderRadius: "3px",
                      padding: "0.6rem 0.75rem",
                      fontSize: "0.73rem",
                      color: "#777",
                      lineHeight: 1.6,
                      marginBottom: f.security ? "0.6rem" : 0,
                    }}
                  >
                    <span style={{ color: "#60a5fa" }}>Technical: </span>
                    {f.technical}
                  </div>
                  {f.security && (
                    <div
                      style={{
                        background: f.securityLevel === "critical" ? "rgba(239,68,68,0.08)" : "rgba(96,165,250,0.08)",
                        border: `1px solid ${f.securityLevel === "critical" ? "rgba(239,68,68,0.3)" : "rgba(96,165,250,0.3)"}`,
                        borderRadius: "3px",
                        padding: "0.6rem 0.75rem",
                        fontSize: "0.73rem",
                        color: f.securityLevel === "critical" ? "#fca5a5" : "#93c5fd",
                        lineHeight: 1.6,
                      }}
                    >
                      <span style={{ fontWeight: 700, marginRight: "0.4rem" }}>
                        {f.securityLevel === "critical" ? "⚠ Security Impact: " : "ⓘ Security Note: "}
                      </span>
                      {f.security}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Security Comparison Table */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ fontSize: "0.65rem", color: "#666", letterSpacing: "0.15em", marginBottom: "1rem" }}>
            SECURITY MITIGATION COMPARISON
          </div>
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "6px", overflow: "hidden" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr 1.5fr",
                background: "#0d0d0d",
                borderBottom: "1px solid #1e1e1e",
                padding: "0.5rem 1rem",
                fontSize: "0.6rem",
                color: "#555",
                letterSpacing: "0.1em",
              }}
            >
              <span>MITIGATION</span>
              <span>DEFAULT GCC</span>
              <span>THIS COMMAND</span>
              <span>IMPACT</span>
            </div>
            {comparisonRows.map((row, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr 1.5fr",
                  padding: "0.6rem 1rem",
                  borderBottom: i < comparisonRows.length - 1 ? "1px solid #1a1a1a" : "none",
                  fontSize: "0.72rem",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <span style={{ color: "#ccc" }}>{row.mitigation}</span>
                <span
                  style={{
                    color: row.defaultState === "ENABLED" ? "#86efac" : row.defaultState === "STRIPPED" ? "#f59e0b" : "#ccc",
                  }}
                >
                  {row.defaultState}
                </span>
                <span
                  style={{
                    color: row.thisCmd.startsWith("DISABLED") ? "#ef4444" : row.thisCmd.startsWith("INCLUDED") ? "#60a5fa" : "#86efac",
                  }}
                >
                  {row.thisCmd}
                </span>
                <span style={{ color: "#777" }}>{row.impact}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stack Frame Visualization */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ fontSize: "0.65rem", color: "#666", letterSpacing: "0.15em", marginBottom: "1rem" }}>
            STACK FRAME — student_login() — BUFFER OVERFLOW ANALYSIS
          </div>
          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: "280px" }}>
              <div style={{ fontSize: "0.65rem", color: "#555", marginBottom: "0.5rem" }}>NORMAL STACK (safe input)</div>
              <div style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: "4px", overflow: "hidden" }}>
                {[
                  { label: "main() return addr", addr: "rbp+8", color: "#86efac", note: "→ safe" },
                  { label: "saved rbp", addr: "rbp+0", color: "#60a5fa", note: "" },
                  { label: "username[20] bytes", addr: "rbp-32", color: "#FFD700", note: "← scanf writes here" },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "stretch", borderBottom: "1px solid #111" }}>
                    <div style={{ background: `${r.color}15`, borderRight: `3px solid ${r.color}`, padding: "0.5rem 0.75rem", fontSize: "0.68rem", color: r.color, minWidth: "100px" }}>
                      {r.addr}
                    </div>
                    <div style={{ padding: "0.5rem 0.75rem", flex: 1 }}>
                      <div style={{ color: "#ccc", fontSize: "0.7rem" }}>{r.label}</div>
                      {r.note && <div style={{ color: "#555", fontSize: "0.6rem" }}>{r.note}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, minWidth: "280px" }}>
              <div style={{ fontSize: "0.65rem", color: "#ef4444", marginBottom: "0.5rem" }}>OVERFLOW STACK (20 byte input)</div>
              <div style={{ background: "#0d0d0d", border: "1px solid #3a0000", borderRadius: "4px", overflow: "hidden" }}>
                {[
                  { label: "OVERWRITTEN → 0x4010f0", addr: "rbp+8", color: "#ef4444", note: "admin_panel() addr" },
                  { label: "OVERWRITTEN with 'A'*8", addr: "rbp+0", color: "#ef4444", note: "" },
                  { label: "username[20] + 12 extra", addr: "rbp-32", color: "#f59e0b", note: "32 bytes written" },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "stretch", borderBottom: "1px solid #1a0000" }}>
                    <div style={{ background: `${r.color}15`, borderRight: `3px solid ${r.color}`, padding: "0.5rem 0.75rem", fontSize: "0.68rem", color: r.color, minWidth: "100px" }}>
                      {r.addr}
                    </div>
                    <div style={{ padding: "0.5rem 0.75rem", flex: 1 }}>
                      <div style={{ color: "#fca5a5", fontSize: "0.7rem" }}>{r.label}</div>
                      {r.note && <div style={{ color: "#ef444488", fontSize: "0.6rem" }}>{r.note}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: "1rem",
              background: "rgba(239,68,68,0.07)",
              border: "1px solid rgba(239,68,68,0.2)",
              borderRadius: "4px",
              padding: "0.75rem 1rem",
              fontSize: "0.75rem",
              color: "#fca5a5",
              lineHeight: 1.6,
            }}
          >
            <strong>Exploit chain:</strong> Input 32 bytes of padding (fills username[20] + saved rbp) then append the 8-byte address of{" "}
            <span style={{ color: "#FFD700" }}>admin_panel()</span> (0x4010f0). When{" "}
            <span style={{ color: "#f59e0b" }}>student_login()</span> executes{" "}
            <span style={{ color: "#60a5fa" }}>ret</span>, it pops the corrupted return address and jumps to admin_panel() — which was never reachable through normal program flow.
          </div>
        </div>

        {/* GCC Pipeline for this command */}
        <div>
          <div style={{ fontSize: "0.65rem", color: "#666", letterSpacing: "0.15em", marginBottom: "1rem" }}>
            COMPILATION PIPELINE FOR THIS COMMAND
          </div>
          <div style={{ display: "flex", gap: "0", flexWrap: "wrap" }}>
            {[
              { step: "1", name: "Preprocess", detail: "Expand stdio.h", output: "tmp.i", color: "#f59e0b" },
              { step: "2", name: "Compile", detail: "C → x86-64 ASM\n+ DWARF debug info", output: "tmp.s", color: "#a78bfa" },
              { step: "3", name: "Assemble", detail: "ASM → machine code\nNo stack canary\nNo PIE relocs", output: "tmp.o", color: "#22c55e" },
              { step: "4", name: "Link", detail: "Resolve libc\nFixed base 0x400000\nOutput named binary", output: "greedHunterDemo", color: "#ef4444" },
            ].map((s, i, arr) => (
              <div key={s.step} style={{ display: "flex", alignItems: "center", flex: 1, minWidth: "180px" }}>
                <div
                  style={{
                    background: "#111",
                    border: `1px solid ${s.color}44`,
                    borderLeft: `3px solid ${s.color}`,
                    borderRadius: "4px",
                    padding: "0.75rem",
                    flex: 1,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.3rem" }}>
                    <span
                      style={{
                        background: s.color,
                        color: "#000",
                        borderRadius: "50%",
                        width: "18px",
                        height: "18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "0.6rem",
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {s.step}
                    </span>
                    <span style={{ color: "#fff", fontSize: "0.75rem", fontWeight: 700 }}>{s.name}</span>
                  </div>
                  <div style={{ color: "#666", fontSize: "0.65rem", lineHeight: 1.5, whiteSpace: "pre-line", marginBottom: "0.3rem" }}>
                    {s.detail}
                  </div>
                  <div
                    style={{
                      background: `${s.color}18`,
                      border: `1px solid ${s.color}44`,
                      color: s.color,
                      padding: "0.1rem 0.4rem",
                      borderRadius: "2px",
                      fontSize: "0.6rem",
                      display: "inline-block",
                    }}
                  >
                    → {s.output}
                  </div>
                </div>
                {i < arr.length - 1 && (
                  <span style={{ color: "#333", padding: "0 0.25rem", fontSize: "1rem" }}>›</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
