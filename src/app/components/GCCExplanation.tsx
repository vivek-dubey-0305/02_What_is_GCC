import { useState } from "react";

const stages = [
  {
    num: "01",
    name: "Preprocessing",
    flag: "gcc -E",
    color: "#f59e0b",
    icon: "⚙",
    input: ".c",
    output: ".i",
    description:
      "The preprocessor handles all directives beginning with #. It expands #include files inline, replaces #define macros, evaluates conditional compilation blocks (#ifdef, #ifndef), and strips comments. The result is a pure, flat C source file.",
    details: [
      "#include <stdio.h> → entire stdio.h contents inlined",
      "#define macros → replaced with literal values",
      "Comments stripped",
      "Line number markers added for error reporting",
    ],
  },
  {
    num: "02",
    name: "Compilation",
    flag: "gcc -S",
    color: "#a78bfa",
    icon: "⟨⟩",
    input: ".i",
    output: ".s",
    description:
      "The compiler translates the expanded C source into assembly language. This is the most complex stage: it performs lexical analysis (tokenization), syntax analysis (parse tree), semantic analysis (type checking), intermediate representation generation, optimization passes, and finally target-specific x86-64 code generation.",
    details: [
      "Lexer tokenizes source into keywords, identifiers, literals",
      "Parser builds Abstract Syntax Tree (AST)",
      "Type checker validates all expressions",
      "Backend generates AT&T x86-64 assembly instructions",
    ],
  },
  {
    num: "03",
    name: "Assembly",
    flag: "gcc -c",
    color: "#22c55e",
    icon: "01",
    input: ".s",
    output: ".o",
    description:
      "The assembler (GNU as) converts human-readable assembly language into binary machine code. The output is an ELF object file (.o). Function calls to external libraries (like printf) are left as unresolved references — placeholders that the linker will fill in.",
    details: [
      "Assembly mnemonics → binary opcodes (e.g. push → 0x55)",
      "Labels converted to relative byte offsets",
      "External symbols left as relocatable references",
      "Object file contains: .text, .data, .bss sections",
    ],
  },
  {
    num: "04",
    name: "Linking",
    flag: "gcc (default)",
    color: "#ef4444",
    icon: "⛓",
    input: ".o",
    output: "EXE",
    description:
      "The linker (GNU ld) combines one or more object files with system libraries. It resolves all external symbol references (printf → libc), assigns final memory addresses, and produces a complete executable. By default GCC links dynamically against glibc.",
    details: [
      "Resolves printf/scanf → links against libc.so.6",
      "Merges .text sections from all .o files",
      "Sets entry point (_start → main)",
      "Outputs complete ELF executable with program headers",
    ],
  },
];

const definitions = [
  {
    term: "GC",
    subtitle: "The Compilation Process",
    color: "#f59e0b",
    borderColor: "#92400e",
    paragraphs: [
      "In the context of GCC, 'GC' stands for GNU C — the original C language compiler at the heart of the GNU Compiler Collection. When people say 'GC' in a compiler context here, they're referring to the act of compilation itself: taking human-written C source code and transforming it into executable machine code.",
      "Note: 'GC' in other programming contexts means Garbage Collection — automatic memory management. C does NOT have garbage collection. In C, the programmer manually manages memory with malloc() and free(). This distinction is critical: GCC compiles C code that requires manual memory management.",
    ],
    badge: "GNU C",
  },
  {
    term: "GCC",
    subtitle: "GNU Compiler Collection",
    color: "#ef4444",
    borderColor: "#7f1d1d",
    paragraphs: [
      "GCC stands for GNU Compiler Collection — a free, open-source compiler system developed by the GNU Project, originally released by Richard Stallman in 1987. It was initially called the GNU C Compiler, but as support for more languages was added, it became the GNU Compiler Collection.",
      "GCC supports C, C++, Fortran, Ada, Go, D, Objective-C, and more. It is the default compiler on virtually every Linux distribution and is the backbone of the entire open-source software ecosystem. On Windows, MinGW (Minimalist GNU for Windows) packages GCC to compile native Windows executables — producing .exe files using the same GCC compilation pipeline.",
    ],
    badge: "GNU Compiler Collection",
  },
];

export function GCCExplanation() {
  const [activeStage, setActiveStage] = useState(0);
  const stage = stages[activeStage];

  return (
    <div style={{ fontFamily: "'JetBrains Mono', monospace" }}>
      {/* Hero */}
      <div
        style={{
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%)",
          borderBottom: "1px solid #2a0000",
          padding: "3rem 2rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(239,68,68,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(251,191,36,0.08) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            background: "rgba(239,68,68,0.15)",
            border: "1px solid rgba(239,68,68,0.4)",
            borderRadius: "4px",
            padding: "0.25rem 0.75rem",
            color: "#ef4444",
            fontSize: "0.7rem",
            letterSpacing: "0.15em",
            marginBottom: "1.5rem",
          }}
        >
          <span>●</span> GREDHUNTER ACADEMY — GCC WORKSHOP
        </div>
        <h1
          style={{
            color: "#FFD700",
            fontSize: "3.5rem",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            margin: 0,
            lineHeight: 1,
            textShadow: "0 0 40px rgba(255,215,0,0.3)",
          }}
        >
          GNU Compiler Collection
        </h1>
        <p
          style={{
            color: "#888",
            marginTop: "1rem",
            fontSize: "0.95rem",
            letterSpacing: "0.05em",
          }}
        >
          From source code to executable — understanding every stage of the GCC compilation pipeline
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "1.5rem",
            marginTop: "2rem",
            flexWrap: "wrap",
          }}
        >
          {["C", "C++", "Fortran", "Ada", "Go", "D"].map((lang) => (
            <span
              key={lang}
              style={{
                background: "rgba(255,215,0,0.08)",
                border: "1px solid rgba(255,215,0,0.2)",
                color: "#FFD700",
                padding: "0.2rem 0.6rem",
                borderRadius: "3px",
                fontSize: "0.75rem",
                letterSpacing: "0.05em",
              }}
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* GC and GCC Definitions */}
      <div style={{ padding: "3rem 2rem", background: "#0d0d0d" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              fontSize: "0.7rem",
              color: "#666",
              letterSpacing: "0.2em",
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <span style={{ color: "#FFD700" }}>▸</span> CORE DEFINITIONS
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {definitions.map((def) => (
              <div
                key={def.term}
                style={{
                  background: "#111",
                  border: `1px solid ${def.borderColor}`,
                  borderLeft: `4px solid ${def.color}`,
                  borderRadius: "6px",
                  padding: "1.75rem",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "1.25rem",
                    right: "1.25rem",
                    background: `rgba(${def.color === "#f59e0b" ? "245,158,11" : "239,68,68"},0.15)`,
                    border: `1px solid ${def.color}`,
                    borderRadius: "3px",
                    padding: "0.15rem 0.5rem",
                    fontSize: "0.6rem",
                    color: def.color,
                    letterSpacing: "0.1em",
                  }}
                >
                  {def.badge}
                </div>
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 800,
                    color: def.color,
                    lineHeight: 1,
                    marginBottom: "0.25rem",
                    textShadow: `0 0 20px ${def.color}44`,
                  }}
                >
                  {def.term}
                </div>
                <div
                  style={{ color: "#aaa", fontSize: "0.8rem", marginBottom: "1.25rem" }}
                >
                  {def.subtitle}
                </div>
                {def.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      color: "#ccc",
                      fontSize: "0.82rem",
                      lineHeight: 1.7,
                      marginBottom: i === 0 ? "0.75rem" : 0,
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MinGW Note */}
      <div style={{ background: "#080808", padding: "1rem 2rem" }}>
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            background: "rgba(255,215,0,0.05)",
            border: "1px solid rgba(255,215,0,0.2)",
            borderRadius: "4px",
            padding: "1rem 1.5rem",
            display: "flex",
            gap: "1rem",
            alignItems: "flex-start",
          }}
        >
          <span style={{ color: "#FFD700", fontSize: "1rem", marginTop: "0.1rem" }}>
            ⚙
          </span>
          <div>
            <div
              style={{
                color: "#FFD700",
                fontSize: "0.75rem",
                fontWeight: 700,
                marginBottom: "0.25rem",
                letterSpacing: "0.05em",
              }}
            >
              MinGW (Minimalist GNU for Windows)
            </div>
            <div style={{ color: "#999", fontSize: "0.8rem", lineHeight: 1.6 }}>
              MinGW ports GCC to Windows, enabling it to produce native Windows{" "}
              <span style={{ color: "#FFD700" }}>.exe</span> files. It bundles
              gcc.exe, as.exe, ld.exe and the Windows runtime libraries. The
              compilation pipeline is identical to Linux GCC — same four stages,
              same flags — but the output targets the PE/COFF format instead of
              ELF.
            </div>
          </div>
        </div>
      </div>

      {/* Compilation Pipeline */}
      <div style={{ padding: "3rem 2rem", background: "#0d0d0d" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <div
            style={{
              fontSize: "0.7rem",
              color: "#666",
              letterSpacing: "0.2em",
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <span style={{ color: "#ef4444" }}>▸</span> COMPILATION PIPELINE — 4 STAGES
          </div>

          {/* Stage Selector */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            {stages.map((s, i) => (
              <button
                key={s.num}
                onClick={() => setActiveStage(i)}
                style={{
                  background: activeStage === i ? s.color : "transparent",
                  border: `1px solid ${activeStage === i ? s.color : "#2a2a2a"}`,
                  color: activeStage === i ? "#000" : "#888",
                  padding: "0.4rem 1rem",
                  borderRadius: "3px",
                  cursor: "pointer",
                  fontSize: "0.75rem",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: activeStage === i ? 700 : 400,
                  transition: "all 0.15s",
                }}
              >
                {s.num} {s.name}
              </button>
            ))}
          </div>

          {/* Pipeline Visual */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0",
              marginBottom: "2rem",
              overflowX: "auto",
              padding: "1rem 0",
            }}
          >
            {stages.map((s, i) => (
              <div key={s.num} style={{ display: "flex", alignItems: "center" }}>
                <div
                  onClick={() => setActiveStage(i)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.5rem",
                    cursor: "pointer",
                    minWidth: "120px",
                  }}
                >
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: activeStage === i ? s.color : "#111",
                      border: `2px solid ${activeStage === i ? s.color : "#333"}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.25rem",
                      color: activeStage === i ? "#000" : s.color,
                      transition: "all 0.2s",
                      boxShadow: activeStage === i ? `0 0 20px ${s.color}55` : "none",
                    }}
                  >
                    {s.icon}
                  </div>
                  <div
                    style={{
                      fontSize: "0.65rem",
                      color: activeStage === i ? s.color : "#666",
                      textAlign: "center",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {s.name}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.25rem",
                      fontSize: "0.6rem",
                    }}
                  >
                    <span
                      style={{
                        background: "#1a1a1a",
                        border: "1px solid #333",
                        color: "#888",
                        padding: "0.1rem 0.3rem",
                        borderRadius: "2px",
                      }}
                    >
                      {s.input}
                    </span>
                    <span style={{ color: "#444" }}>→</span>
                    <span
                      style={{
                        background: activeStage === i ? `${s.color}22` : "#1a1a1a",
                        border: `1px solid ${activeStage === i ? s.color : "#333"}`,
                        color: activeStage === i ? s.color : "#888",
                        padding: "0.1rem 0.3rem",
                        borderRadius: "2px",
                      }}
                    >
                      {s.output}
                    </span>
                  </div>
                </div>
                {i < stages.length - 1 && (
                  <div
                    style={{
                      width: "50px",
                      height: "2px",
                      background: `linear-gradient(90deg, ${stages[i].color}44, ${stages[i + 1].color}44)`,
                      marginBottom: "30px",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Active Stage Detail */}
          <div
            style={{
              background: "#111",
              border: `1px solid ${stage.color}44`,
              borderLeft: `4px solid ${stage.color}`,
              borderRadius: "6px",
              padding: "1.75rem",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <div>
                <span
                  style={{
                    fontSize: "0.65rem",
                    color: stage.color,
                    letterSpacing: "0.15em",
                    display: "block",
                    marginBottom: "0.25rem",
                  }}
                >
                  STAGE {stage.num}
                </span>
                <span style={{ fontSize: "1.25rem", color: "#fff", fontWeight: 700 }}>
                  {stage.name}
                </span>
              </div>
              <span
                style={{
                  background: `${stage.color}22`,
                  border: `1px solid ${stage.color}`,
                  color: stage.color,
                  padding: "0.25rem 0.75rem",
                  borderRadius: "3px",
                  fontSize: "0.75rem",
                }}
              >
                {stage.flag}
              </span>
            </div>
            <p style={{ color: "#bbb", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
              {stage.description}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
              {stage.details.map((d, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                    fontSize: "0.78rem",
                    color: "#999",
                  }}
                >
                  <span style={{ color: stage.color, marginTop: "0.1rem", flexShrink: 0 }}>
                    ›
                  </span>
                  {d}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
