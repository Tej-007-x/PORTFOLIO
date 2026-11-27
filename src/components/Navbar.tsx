"use client";

import React, { useState, useEffect } from "react";
import {
  Terminal,
  FolderGit2,
  Briefcase,
  Cpu,
  Mail,
  Check,
  Copy,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-[#06080d]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/50"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#canvas-hero"
          className="flex items-center gap-2.5 group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1px] shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#06080d] rounded-[11px] flex items-center justify-center">
              <span className="font-mono font-bold text-xs bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-indigo-400">
                TK
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white group-hover:text-indigo-300 transition-colors">
              Teja Karuku
            </span>
            <span className="text-[10px] font-mono text-slate-400 leading-none">
              AI / Machine Learning
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 glass-panel px-3 py-1.5 rounded-full border-white/5">
          <a
            href="#projects"
            className="px-3.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-colors flex items-center gap-1.5"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Projects</span>
          </a>
          <a
            href="#experience"
            className="px-3.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-colors flex items-center gap-1.5"
          >
            <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
            <span>Experience</span>
          </a>
          <a
            href="#skills"
            className="px-3.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-colors flex items-center gap-1.5"
          >
            <Cpu className="w-3.5 h-3.5 text-amber-400" />
            <span>Skills</span>
          </a>
          <a
            href="#terminal"
            className="px-3.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-colors flex items-center gap-1.5"
          >
            <Terminal className="w-3.5 h-3.5 text-emerald-400" />
            <span>Terminal</span>
          </a>
          <a
            href="#contact"
            className="px-3.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5 text-rose-400" />
            <span>Contact</span>
          </a>
        </nav>

        {/* Action Button & Availability Badge */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Pisa, Italy</span>
          </div>

          <button
            onClick={copyEmail}
            className="glass-button px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-200 flex items-center gap-1.5 group cursor-pointer"
            title="Click to copy email address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-mono">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-indigo-400 group-hover:scale-110 transition-transform" />
                <span className="font-mono">{PERSONAL_INFO.email}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
