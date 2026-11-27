"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { ScrollyCanvas } from "@/components/ScrollyCanvas";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { SkillsGrid } from "@/components/SkillsGrid";
import { InteractiveTerminal } from "@/components/InteractiveTerminal";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#06080d] text-slate-100 flex flex-col">
      {/* Floating Navigation */}
      <Navbar />

      {/* Component 1 & 2: 500vh Scrollytelling Canvas + Parallax Overlay */}
      <ScrollyCanvas />

      {/* Post-Scroll Sections */}
      <div className="relative z-20 bg-[#06080d] bg-grid-pattern">
        {/* Component 3: Work & Case Studies */}
        <Projects />

        {/* Experience & Academic Track */}
        <Experience />

        {/* Skills & Systems Matrix */}
        <SkillsGrid />

        {/* Developer Terminal */}
        <InteractiveTerminal />

        {/* Contact Section */}
        <ContactSection />

        {/* Footer */}
        <Footer />
      </div>
    </main>
  );
}
