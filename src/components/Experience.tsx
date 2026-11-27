"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Award,
  BadgeCheck,
  Languages,
} from "lucide-react";
import {
  EXPERIENCES,
  CERTIFICATIONS,
  ACHIEVEMENTS,
  SPOKEN_LANGUAGES,
} from "@/data/portfolioData";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-white/10 text-xs font-mono text-indigo-400 mb-4">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Academic &amp; Industry Trajectory</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Experience &amp; Education
        </h2>
        <p className="mt-4 text-slate-400 max-w-2xl text-base sm:text-lg">
          MSc Computer Science (Artificial Intelligence) at the University of Pisa, data analytics at Cognizant Technologies, and BSc foundations in Mathematics, Physics &amp; Computer Science.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-indigo-500/20 ml-4 sm:ml-32 space-y-12">
        {EXPERIENCES.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative pl-8 sm:pl-10 group"
          >
            {/* Timeline Node Icon */}
            <div className="absolute -left-4 top-1.5 w-8 h-8 rounded-full bg-[#06080d] border-2 border-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform">
              {exp.type === "Education" ? (
                <GraduationCap className="w-4 h-4 text-cyan-400" />
              ) : (
                <Briefcase className="w-4 h-4 text-indigo-400" />
              )}
            </div>

            {/* Content Card */}
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 glass-panel-hover">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{exp.period}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>{exp.location}</span>
                </div>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-200 transition-colors">
                {exp.role}
              </h3>
              <p className="text-sm font-semibold text-cyan-400 mb-4">
                {exp.company}
              </p>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {exp.description}
              </p>

              {/* Achievements */}
              <div className="space-y-2 mb-6">
                {exp.achievements.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Technology Tags */}
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-800/60 text-slate-300 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Credentials, Achievements & Languages */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="glass-panel p-6 rounded-2xl border border-white/10 glass-panel-hover"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <div className="p-2 rounded-xl bg-slate-900 border border-white/10">
              <BadgeCheck className="w-4 h-4 text-cyan-400" />
            </div>
            <h3 className="text-base font-bold text-white">Certifications</h3>
          </div>
          <ul className="space-y-3">
            {CERTIFICATIONS.map((cert) => (
              <li key={cert.title} className="text-xs sm:text-sm text-slate-300">
                <p className="font-medium text-slate-200">{cert.title}</p>
                <p className="text-[11px] font-mono text-indigo-400">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="glass-panel p-6 rounded-2xl border border-white/10 glass-panel-hover"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <div className="p-2 rounded-xl bg-slate-900 border border-white/10">
              <Award className="w-4 h-4 text-amber-400" />
            </div>
            <h3 className="text-base font-bold text-white">Achievements</h3>
          </div>
          <ul className="space-y-3">
            {ACHIEVEMENTS.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="glass-panel p-6 rounded-2xl border border-white/10 glass-panel-hover"
        >
          <div className="flex items-center gap-2.5 mb-4">
            <div className="p-2 rounded-xl bg-slate-900 border border-white/10">
              <Languages className="w-4 h-4 text-emerald-400" />
            </div>
            <h3 className="text-base font-bold text-white">Languages</h3>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {SPOKEN_LANGUAGES.map((item) => (
              <div
                key={item.language}
                className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5"
              >
                <p className="text-xs font-semibold text-slate-200">{item.language}</p>
                <p className="text-[11px] font-mono text-cyan-400 mt-0.5">{item.level}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
