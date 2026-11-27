"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Code2,
  Sparkles,
  CheckCircle2,
  Layers,
  Maximize2,
  X,
  Copy,
  Check,
} from "lucide-react";
import { GithubIcon } from "@/components/Icons";
import { PROJECTS, Project, PERSONAL_INFO } from "@/data/portfolioData";

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const categories = [
    "All",
    "AI & Deep Learning",
    "Data Engineering",
    "Systems & First-Principles",
    "Automation & AI",
  ];

  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const copySnippet = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-white/10 text-xs font-mono text-cyan-400 mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Featured Architecture &amp; Projects</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Engineering &amp; Research Portfolio
        </h2>
        <p className="mt-4 text-slate-400 max-w-2xl text-base sm:text-lg">
          Parameter-efficient LLM fine-tuning, continual learning with EWC &amp; O-LoRA, multi-stage Parquet ETL pipelines, SIMD C++ parallelism, and pure NumPy neural architectures.
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105"
                  : "glass-panel text-slate-400 hover:text-white hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project, index) => {
          const spanFull =
            filteredProjects.length > 1 &&
            filteredProjects.length % 2 === 1 &&
            index === filteredProjects.length - 1;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative rounded-2xl glass-panel p-6 sm:p-8 flex flex-col justify-between glass-panel-hover border border-white/10 overflow-hidden ${
                spanFull ? "md:col-span-2" : ""
              }`}
            >
              {/* Top Glow Accent */}
              <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Category & Year Badge */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-md bg-indigo-950/60 text-indigo-300 border border-indigo-800/40">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {project.isAdditional ? `Additional Project • ${project.year}` : `Project #0${index + 1} • ${project.year}`}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-2xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-cyan-400 mt-1 mb-3">
                  {project.subtitle}
                </p>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Key Metric Highlights */}
                <div className={`grid grid-cols-2 ${spanFull ? "sm:grid-cols-4" : ""} gap-2.5 mb-6`}>
                  {project.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col"
                    >
                      <span className="text-[11px] text-slate-400">
                        {metric.label}
                      </span>
                      <span className="text-xs sm:text-sm font-mono font-semibold text-slate-100 mt-0.5">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Key Bullet Highlights */}
                <ul className="space-y-2 mb-6">
                  {project.highlights.map((item, hIdx) => (
                    <li
                      key={hIdx}
                      className="text-xs text-slate-400 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tag Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-white/5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-slate-800/60 text-slate-300 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="glass-button px-4 py-2 rounded-xl text-xs font-semibold text-indigo-300 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>
                      {project.codeSnippet ? "Inspect Architecture & Code" : "Inspect Architecture"}
                    </span>
                  </button>

                  <a
                    href={project.githubUrl || PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    title="View on GitHub"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Deep-Dive Modal / Architecture Drawer */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl glass-panel p-6 sm:p-8 border border-white/15 shadow-2xl bg-[#0a0e1a]"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="mb-6 pr-8">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                    {activeModalProject.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {activeModalProject.year}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                  {activeModalProject.title}
                </h3>
                <p className="text-sm font-medium text-cyan-400 mt-1">
                  {activeModalProject.subtitle}
                </p>
              </div>

              {/* Architecture Steps */}
              {activeModalProject.architecture && (
                <div className="mb-6 p-4 rounded-xl bg-slate-950/80 border border-white/10">
                  <h4 className="text-xs font-mono text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-indigo-400" />
                    System Architecture Flow
                  </h4>
                  <div className="space-y-2">
                    {activeModalProject.architecture.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center gap-2 text-xs font-mono text-slate-300"
                      >
                        <span className="w-5 h-5 rounded-full bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 flex items-center justify-center text-[10px] shrink-0 font-bold">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Code Snippet (if available) */}
              {activeModalProject.codeSnippet && (
                <div className="mb-6 rounded-xl bg-slate-950 border border-white/10 overflow-hidden">
                  <div className="px-4 py-2 bg-slate-900 border-b border-white/10 flex items-center justify-between">
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5 text-cyan-400" />
                      {activeModalProject.codeSnippet.filename} — Reference Pattern
                    </span>
                    <button
                      onClick={() =>
                        copySnippet(activeModalProject.codeSnippet!.code)
                      }
                      className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed bg-[#05070d]">
                    <code>{activeModalProject.codeSnippet.code}</code>
                  </pre>
                </div>
              )}

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {activeModalProject.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-900/90 border border-white/5 text-center"
                  >
                    <p className="text-[10px] text-slate-400">{metric.label}</p>
                    <p className="text-sm font-mono font-bold text-cyan-300 mt-0.5">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Footer Modal Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  Close Inspection
                </button>
                <a
                  href={activeModalProject.githubUrl || PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 cursor-pointer"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>View GitHub</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
