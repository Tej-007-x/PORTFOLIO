"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Server,
  Layers,
  Terminal,
  Compass,
} from "lucide-react";
import { SKILL_CATEGORIES, PERSONAL_INFO } from "@/data/portfolioData";

export function SkillsGrid() {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Code2":
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case "BrainCircuit":
        return <BrainCircuit className="w-5 h-5 text-indigo-400" />;
      case "Server":
        return <Server className="w-5 h-5 text-amber-400" />;
      default:
        return <Layers className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-white/10 text-xs font-mono text-cyan-400 mb-4">
          <Terminal className="w-3.5 h-3.5" />
          <span>Technical Toolkit &amp; Research Focus</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Skills &amp; Systems Matrix
        </h2>
        <p className="mt-4 text-slate-400 max-w-2xl text-base sm:text-lg">
          Capabilities spanning parameter-efficient LLM adaptation, continual learning, multi-stage data engineering, SIMD high-performance computing, and analytics.
        </p>
      </div>

      {/* Research Focus Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mb-10 glass-panel p-5 sm:p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="p-2 rounded-xl bg-slate-900 border border-white/10">
            <Compass className="w-4 h-4 text-indigo-400" />
          </div>
          <span className="text-xs font-mono uppercase tracking-wider text-slate-300">
            Research Focus
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PERSONAL_INFO.researchFocus.map((topic) => (
            <span
              key={topic}
              className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-950/60 text-indigo-200 border border-indigo-800/40"
            >
              {topic}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {SKILL_CATEGORIES.map((category, index) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 glass-panel-hover flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10 shadow-inner">
                  {getCategoryIcon(category.iconName)}
                </div>
                <h3 className="text-xl font-bold text-white">
                  {category.category}
                </h3>
              </div>

              {/* Skills List with Proficiency Bars */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm font-semibold text-slate-200">
                        {skill.name}
                      </span>
                      {skill.note && (
                        <span className="text-[11px] font-mono text-slate-400 text-right">
                          {skill.note}
                        </span>
                      )}
                    </div>
                    {/* Progress Track */}
                    <div className="w-full h-1.5 bg-slate-800/80 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-indigo-400 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
