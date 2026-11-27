"use client";

import React, { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export function Footer() {
  const [pisaTime, setPisaTime] = useState<string>("");
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setYear(now.getFullYear());
      setPisaTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Europe/Rome",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#04060a] text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Brand & Title */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-tight">
              Teja Karuku
            </span>
            <span className="text-xs font-mono text-indigo-400">
              / AI &amp; Machine Learning
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            MSc Computer Science (Artificial Intelligence) • University of Pisa, Italy
          </p>
        </div>

        {/* Center: Live Time in Pisa */}
        <div className="flex items-center gap-3 px-4 py-2 rounded-full glass-panel border-white/5 text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-400">Pisa, IT:</span>
          <span className="text-slate-200 font-bold">{pisaTime || "14:50:00"} CET</span>
        </div>

        {/* Right Side: Back to Top */}
        <div className="flex items-center gap-4">
          <span className="text-xs text-slate-500 hidden sm:inline">
            Canvas Scrollytelling Engine
          </span>
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl glass-button text-slate-300 hover:text-white flex items-center justify-center cursor-pointer"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-600 gap-3">
        <p>© {year} Teja Karuku. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Designed with high-performance HTML5 Canvas & Next.js
        </p>
      </div>
    </footer>
  );
}
