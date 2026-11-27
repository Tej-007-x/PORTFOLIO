"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import {
  Sparkles,
  ArrowDown,
  Brain,
  Cpu,
  Layers,
  ChevronRight,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export function Overlay({ scrollYProgress }: OverlayProps) {
  // Section 1 (0% to 25% scroll progress) - Center Hero
  const opacity1 = useTransform(scrollYProgress, [0, 0.15, 0.23], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.23], [0, -70]);
  const scale1 = useTransform(scrollYProgress, [0, 0.23], [1, 0.94]);
  const pointerEvents1 = useTransform(scrollYProgress, (v) =>
    v < 0.22 ? "auto" : "none"
  );

  // Section 2 (25% to 55% scroll progress) - Left Aligned: LLMs, Summarization & Continual Learning
  const opacity2 = useTransform(
    scrollYProgress,
    [0.22, 0.32, 0.45, 0.53],
    [0, 1, 1, 0]
  );
  const y2 = useTransform(scrollYProgress, [0.22, 0.34, 0.53], [60, 0, -60]);
  const pointerEvents2 = useTransform(scrollYProgress, (v) =>
    v >= 0.22 && v <= 0.53 ? "auto" : "none"
  );

  // Section 3 (55% to 85% scroll progress) - Right Aligned: Data Engineering & High-Performance Systems
  const opacity3 = useTransform(
    scrollYProgress,
    [0.53, 0.63, 0.76, 0.84],
    [0, 1, 1, 0]
  );
  const y3 = useTransform(scrollYProgress, [0.53, 0.65, 0.84], [60, 0, -60]);
  const pointerEvents3 = useTransform(scrollYProgress, (v) =>
    v > 0.53 && v <= 0.84 ? "auto" : "none"
  );

  // Section 4 (84% to 100% scroll progress) - Transition into Project Grid
  const opacity4 = useTransform(
    scrollYProgress,
    [0.84, 0.92, 1.0],
    [0, 1, 1]
  );
  const y4 = useTransform(scrollYProgress, [0.84, 0.95], [50, 0]);
  const pointerEvents4 = useTransform(scrollYProgress, (v) =>
    v > 0.84 ? "auto" : "none"
  );

  return (
    <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 md:p-12">
      {/* SECTION 1: Hero (0% Scroll) - Center */}
      <motion.div
        style={{
          opacity: opacity1,
          y: y1,
          scale: scale1,
          pointerEvents: pointerEvents1,
        }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4"
      >
        <div className="max-w-4xl flex flex-col items-center">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-white/10 mb-6 shadow-lg shadow-indigo-500/10">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 -ml-4" />
            <span className="text-xs uppercase tracking-wider font-mono text-slate-300">
              MSc Computer Science (AI) • University of Pisa, Italy
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-indigo-300 drop-shadow-sm">
              {PERSONAL_INFO.name}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl md:text-3xl text-indigo-200/90 font-light tracking-wide max-w-2xl mb-6">
            AI / Machine Learning <span className="text-indigo-400 font-mono">&amp; Systems</span>
          </p>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mb-8 leading-relaxed">
            Building and evaluating reliable, resource-efficient machine-learning systems — across parameter-efficient LLM fine-tuning, continual learning, data engineering, and high-performance computing.
          </p>

          {/* Quick Stats Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-panel px-3.5 py-1.5 rounded-lg border-white/5 flex items-center gap-2"
              >
                <span className="text-xs font-mono text-indigo-400 font-semibold">
                  {stat.value}
                </span>
                <span className="text-[11px] text-slate-400">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Scroll Hint */}
          <div className="mt-12 flex flex-col items-center gap-2 animate-bounce">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              Scroll to explore narrative
            </span>
            <ArrowDown className="w-4 h-4 text-indigo-400" />
          </div>
        </div>
      </motion.div>

      {/* SECTION 2: 30% Scroll - Left Aligned: LLMs & Continual Learning */}
      <motion.div
        style={{
          opacity: opacity2,
          y: y2,
          pointerEvents: pointerEvents2,
        }}
        className="absolute inset-0 flex items-center justify-start px-6 md:px-16 lg:px-24"
      >
        <div className="max-w-xl text-left glass-panel p-8 md:p-10 rounded-2xl border-white/10 shadow-2xl shadow-indigo-950/40">
          <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest mb-3">
            <Brain className="w-4 h-4" />
            <span>01 // LLMs &amp; Continual Learning</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Parameter-efficient adaptation &amp; faithful summarization.
          </h2>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            Fine-tuning <span className="text-cyan-300 font-semibold">Qwen2.5-1.5B-Instruct</span> with <span className="text-indigo-300 font-semibold">PEFT/LoRA</span> on multi-domain AmaSum reviews, and studying catastrophic forgetting on 10-task Split-CIFAR100 with <span className="text-cyan-300 font-semibold">EWC</span> and <span className="text-indigo-300 font-semibold">O-LoRA</span>.
          </p>

          {/* Pill tags */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            {["Qwen2.5 + LoRA", "AmaSum Summarization", "10-Task Split-CIFAR100", "EWC & O-LoRA"].map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-xs font-mono rounded-md bg-cyan-950/50 text-cyan-300 border border-cyan-800/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* SECTION 3: 60% Scroll - Right Aligned: Data Engineering & High-Performance Systems */}
      <motion.div
        style={{
          opacity: opacity3,
          y: y3,
          pointerEvents: pointerEvents3,
        }}
        className="absolute inset-0 flex items-center justify-end px-6 md:px-16 lg:px-24"
      >
        <div className="max-w-xl text-left glass-panel p-8 md:p-10 rounded-2xl border-white/10 shadow-2xl shadow-indigo-950/40">
          <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest mb-3">
            <Cpu className="w-4 h-4" />
            <span>02 // Data Pipelines &amp; HPC Systems</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-4">
            Resource-efficient pipelines &amp; low-level compute.
          </h2>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            Engineering multi-stage ETL converting <span className="text-indigo-300 font-semibold">~8.7M records</span> into Zstandard-compressed Apache Parquet, alongside <span className="text-cyan-300 font-semibold">C++ AVX2 / pthreads</span> hash joins on the UniPi SPM cluster and pure NumPy CNN/MLP models.
          </p>

          {/* Pill tags */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
            {["Apache Parquet + Zstd", "~8.7M Record ETL", "C++ AVX2 & pthreads", "NumPy CNN & MLP"].map((tag, i) => (
              <span
                key={i}
                className="px-2.5 py-1 text-xs font-mono rounded-md bg-indigo-950/50 text-indigo-300 border border-indigo-800/40"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* SECTION 4: 90%+ Scroll - Smooth Transition to Work Grid */}
      <motion.div
        style={{
          opacity: opacity4,
          y: y4,
          pointerEvents: pointerEvents4,
        }}
        className="absolute inset-x-0 bottom-12 flex flex-col items-center justify-center text-center px-4"
      >
        <div className="glass-panel px-8 py-5 rounded-2xl border-white/10 shadow-xl flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-300">
            <Layers className="w-4 h-4 text-indigo-400" />
            <span>Scroll Down to Discover Projects &amp; Architecture</span>
          </div>
          <p className="text-lg md:text-xl font-semibold text-white">
            LLM Fine-Tuning, Continual Learning, Data Engineering &amp; HPC
          </p>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-medium tracking-wide transition-all shadow-lg shadow-indigo-600/30 cursor-pointer"
          >
            <span>View Case Studies</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}
