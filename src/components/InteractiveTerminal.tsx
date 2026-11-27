"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal, CornerDownLeft, RefreshCw } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface LogEntry {
  type: "input" | "output" | "system";
  text: string | React.ReactNode;
}

export function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<LogEntry[]>([
    {
      type: "system",
      text: "Connected to teja@unipi-spm-cluster:~$ [Linux / PyTorch / C++ AVX2]",
    },
    {
      type: "system",
      text: "Type 'help' or 'neofetch' to explore research focus, projects, and technical toolkit.",
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    const newHistory: LogEntry[] = [...history, { type: "input", text: input }];

    switch (cmd) {
      case "help":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1 text-slate-300">
              <p className="text-cyan-400 font-bold">AVAILABLE COMMANDS:</p>
              <p><span className="text-indigo-400 font-mono">neofetch</span> - Display profile &amp; research focus</p>
              <p><span className="text-indigo-400 font-mono">projects</span> - View 2026 AI, Data &amp; HPC projects</p>
              <p><span className="text-indigo-400 font-mono">llm</span> - Qwen2.5-1.5B-Instruct LoRA summarization on AmaSum</p>
              <p><span className="text-indigo-400 font-mono">continual</span> - Split-CIFAR100 EWC &amp; O-LoRA study (alias: ola)</p>
              <p><span className="text-indigo-400 font-mono">etl</span> - Multi-stage ~8.7M record Parquet/Zstd pipeline</p>
              <p><span className="text-indigo-400 font-mono">hpc</span> - AVX2 C++ hash join &amp; NumPy CNN/MLP (alias: cnn)</p>
              <p><span className="text-indigo-400 font-mono">skills</span> - Technical toolkit across ML, Data &amp; Systems</p>
              <p><span className="text-indigo-400 font-mono">education</span> - University of Pisa (MSc) &amp; Adikavi Nannaya University (BSc)</p>
              <p><span className="text-indigo-400 font-mono">contact</span> - Display email, phone, GitHub &amp; LinkedIn</p>
              <p><span className="text-indigo-400 font-mono">clear</span> - Clear terminal buffer</p>
            </div>
          ),
        });
        break;

      case "neofetch":
      case "whoami":
        newHistory.push({
          type: "output",
          text: (
            <div className="font-mono text-xs sm:text-sm text-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 my-2">
              <pre className="text-cyan-400 leading-tight">
{`    _______  __  ___
   / ____/ |/ / /   | 
  / __/  |   / / /| | 
 / /___ /   | / ___ | 
/_____//_/|_|/_/  |_| `}
              </pre>
              <div className="space-y-0.5 text-xs">
                <p><span className="text-indigo-400 font-semibold">User:</span> teja@unipi-spm-cluster</p>
                <p><span className="text-indigo-400 font-semibold">Focus:</span> AI / Machine Learning</p>
                <p><span className="text-indigo-400 font-semibold">Education:</span> MSc Computer Science (AI) — University of Pisa</p>
                <p><span className="text-indigo-400 font-semibold">Location:</span> Pisa, Italy</p>
                <p><span className="text-indigo-400 font-semibold">Timeline:</span> Dec 2025 – Present (MSc) | Cognizant (Dec 2024 – Nov 2025)</p>
                <p><span className="text-indigo-400 font-semibold">Toolkit:</span> PyTorch, PEFT/LoRA, PyArrow, Parquet, C++ AVX2, pthreads</p>
                <p><span className="text-indigo-400 font-semibold">Research:</span> LLMs &amp; PEFT, Faithfulness, Continual Learning, Efficient ML</p>
              </div>
            </div>
          ),
        });
        break;

      case "projects":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-2 text-slate-300">
              <p className="text-indigo-400 font-bold">2026 PROJECTS &amp; RESEARCH:</p>
              <p>1. <span className="text-cyan-300 font-bold">Abstractive Summarization (LoRA LLMs)</span> - Qwen2.5-1.5B-Instruct on AmaSum.</p>
              <p>2. <span className="text-cyan-300 font-bold">Continual Learning on Split-CIFAR100</span> - 10-task ResNet-18 with EWC &amp; O-LoRA.</p>
              <p>3. <span className="text-cyan-300 font-bold">Social Media Data Engineering Pipeline</span> - ~8.7M records CSV to Zstd Parquet.</p>
              <p>4. <span className="text-cyan-300 font-bold">Parallel SIMD Hash Join &amp; NumPy NNs</span> - C++ AVX2/pthreads on UniPi SPM + CNN/MLP.</p>
              <p>5. <span className="text-cyan-300 font-bold">ZenLauncher (Additional)</span> - Keyboard-driven Python launcher with AI routing.</p>
              <p className="text-xs text-slate-500 italic">Type &apos;llm&apos;, &apos;continual&apos;, &apos;etl&apos;, or &apos;hpc&apos; for technical details.</p>
            </div>
          ),
        });
        break;

      case "llm":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1.5 text-slate-300 text-xs">
              <p className="text-cyan-300 font-bold">Abstractive Summarization with LoRA Fine-Tuned LLMs (2026):</p>
              <p>• Model &amp; Dataset: Fine-tuned Qwen2.5-1.5B-Instruct via PEFT/LoRA on multi-domain AmaSum product reviews.</p>
              <p>• Pipeline: Memory-conscious train, validation, and test splits evaluating fluency and factual alignment.</p>
            </div>
          ),
        });
        break;

      case "ola":
      case "continual":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1.5 text-slate-300 text-xs">
              <p className="text-cyan-300 font-bold">Continual Learning on Split-CIFAR100 (2026):</p>
              <p>• Setup: 10-task Split-CIFAR100 continual learning benchmark on ResNet-18.</p>
              <p>• EWC Comparison: Evaluated sequential fine-tuning vs Elastic Weight Consolidation across λ = 100–3000.</p>
              <p>• O-LoRA: Froze base-network weights and applied orthogonality constraints across task-specific adapters.</p>
            </div>
          ),
        });
        break;

      case "etl":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1.5 text-slate-300 text-xs">
              <p className="text-cyan-300 font-bold">Multi-Stage Social Media Data Engineering Pipeline (2026):</p>
              <p>• Scale: Processed approximately 8.7 million records from raw CSV into Zstandard-compressed Apache Parquet.</p>
              <p>• Strategy: Benchmarked column-selective and chunked loading with Pandas &amp; PyArrow to cut memory overhead.</p>
            </div>
          ),
        });
        break;

      case "hpc":
      case "cnn":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1.5 text-slate-300 text-xs">
              <p className="text-cyan-300 font-bold">Parallel SIMD Hash Join &amp; Neural Architectures from Scratch (2026):</p>
              <p>• Systems: Multithreaded AVX2-vectorized hash-join algorithms (C++, pthreads, g++ -O3) benchmarked on the University of Pisa SPM cluster.</p>
              <p>• First-Principles ML: Implemented both a Convolutional Neural Network (CNN) and a Multilayer Perceptron (MLP) from scratch using NumPy.</p>
            </div>
          ),
        });
        break;

      case "skills":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1 text-slate-300 text-xs">
              <p className="text-indigo-400 font-bold">TECHNICAL TOOLKIT:</p>
              <p><span className="text-slate-400">ML &amp; LLMs:</span> PyTorch, TensorFlow, scikit-learn, Hugging Face, PEFT/LoRA, EWC, O-LoRA, RAG, LangChain, LlamaIndex, Multi-Agent Systems</p>
              <p><span className="text-slate-400">Data Eng &amp; BI:</span> Pandas, NumPy, PyArrow, Apache Parquet (Zstd), K-means, Power BI, Tableau, Excel, R, Matplotlib, Seaborn</p>
              <p><span className="text-slate-400">Systems &amp; HPC:</span> C++, g++ -O3, AVX2 SIMD, POSIX threads, Distributed Systems, Linux Cluster Benchmarking, Git, SSH</p>
              <p><span className="text-slate-400">Languages &amp; DBs:</span> Python, C++, C, Java, JavaScript, SQL, MATLAB (R2025b); PostgreSQL, MySQL, Qdrant</p>
            </div>
          ),
        });
        break;

      case "education":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-2 text-slate-300 text-xs">
              <div>
                <p className="text-cyan-300 font-bold">MSc / Laurea Magistrale in Computer Science — Artificial Intelligence</p>
                <p className="text-slate-300">University of Pisa (Università di Pisa) — Pisa, Italy (Dec 2025 – Present)</p>
                <p className="text-slate-400">Coursework: Continual Learning, Deep Learning, Neural Networks, Machine Learning, Human Language Technologies, Computer Vision, Data Mining, Distributed Systems, Parallel Computing, Algorithm Engineering.</p>
              </div>
              <div>
                <p className="text-cyan-300 font-bold">BSc / Laurea Triennale in Mathematics, Physics, and Computer Science</p>
                <p className="text-slate-300">Adikavi Nannaya University — India (Aug 2021 – Sep 2023)</p>
              </div>
            </div>
          ),
        });
        break;

      case "contact":
        newHistory.push({
          type: "output",
          text: (
            <div className="space-y-1 text-slate-300 text-xs">
              <p className="text-indigo-400 font-bold">CONTACT INFO:</p>
              <p>Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyan-300 underline">{PERSONAL_INFO.email}</a></p>
              <p>Phone: <span className="text-slate-300">{PERSONAL_INFO.phone}</span></p>
              <p>Location: <span className="text-slate-300">{PERSONAL_INFO.location}</span></p>
              <p>GitHub: <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline">github.com/Tej-007-x</a></p>
              <p>LinkedIn: <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-300 underline">linkedin.com/in/teja-karuku-526678241</a></p>
            </div>
          ),
        });
        break;

      case "clear":
        setHistory([]);
        setInput("");
        return;

      default:
        newHistory.push({
          type: "output",
          text: (
            <span className="text-rose-400">
              Command not recognized: &apos;{cmd}&apos;. Type <span className="text-white font-bold">&apos;help&apos;</span> for available commands.
            </span>
          ),
        });
        break;
    }

    setHistory(newHistory);
    setInput("");
  };

  const handleQuickCommand = (cmd: string) => {
    setInput(cmd);
  };

  return (
    <section id="terminal" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-white/10 text-xs font-mono text-emerald-400 mb-4">
          <Terminal className="w-3.5 h-3.5" />
          <span>Interactive Shell</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Developer Command Interface
        </h2>
        <p className="mt-3 text-slate-400 max-w-xl text-sm sm:text-base">
          Execute terminal commands directly to inspect LLM, continual learning, ETL, and HPC projects, coursework, and contact details.
        </p>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {["neofetch", "projects", "llm", "continual", "etl", "hpc", "skills", "education", "contact"].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleQuickCommand(cmd)}
              className="px-3 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 transition-colors cursor-pointer"
            >
              ${cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Window */}
      <div className="rounded-2xl glass-panel border border-white/15 overflow-hidden shadow-2xl shadow-indigo-950/50 bg-[#05070d]">
        {/* Terminal Title Bar */}
        <div className="px-4 py-3 bg-slate-900/90 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-500/80" />
            <div className="w-3 h-3 rounded-full bg-amber-500/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-xs font-mono text-slate-400">
            teja@unipi-spm-cluster:~ (zsh)
          </span>
          <button
            onClick={() => setHistory([])}
            className="text-slate-500 hover:text-slate-300 transition-colors p-1"
            title="Clear buffer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Terminal Body */}
        <div className="p-6 font-mono text-xs sm:text-sm min-h-[320px] max-h-[480px] overflow-y-auto space-y-3">
          {history.map((entry, idx) => (
            <div key={idx}>
              {entry.type === "system" && (
                <p className="text-slate-400">{entry.text}</p>
              )}
              {entry.type === "input" && (
                <div className="flex items-center gap-2 text-slate-200">
                  <span className="text-emerald-400">teja@unipi-spm-cluster:~$</span>
                  <span>{entry.text}</span>
                </div>
              )}
              {entry.type === "output" && (
                <div className="pl-4 border-l border-white/10 py-1">
                  {entry.text}
                </div>
              )}
            </div>
          ))}
          <div ref={terminalEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleCommand}
          className="p-3 bg-slate-950/90 border-t border-white/10 flex items-center gap-3"
        >
          <span className="text-emerald-400 font-mono text-xs sm:text-sm shrink-0 pl-2">
            teja@unipi-spm-cluster:~$
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type 'help', 'neofetch', or click pills above..."
            className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder:text-slate-600"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
            title="Execute"
          >
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}
