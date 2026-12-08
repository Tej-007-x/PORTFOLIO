"use client";

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import confetti from "canvas-confetti";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface ContactFormState {
  name: string;
  email: string;
  message: string;
  website: string;
}

const INITIAL_FORM_STATE: ContactFormState = {
  name: "",
  email: "",
  message: "",
  website: "",
};

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormState>(INITIAL_FORM_STATE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg("Please fill out your name, email, and message.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website: formData.website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.ok) {
        setErrorMsg(
          data?.error ||
            `Could not send your message. Please email ${PERSONAL_INFO.email} directly.`
        );
        return;
      }

      setSubmittedEmail(trimmedEmail);
      setFormData(INITIAL_FORM_STATE);
      setIsSubmitted(true);

      // Fire celebratory confetti after real delivery succeeds
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#6366f1", "#38bdf8", "#ec4899", "#10b981"],
        });
      } catch {
        // safe fallback
      }
    } catch {
      setErrorMsg(
        `Network error while sending your message. Please email ${PERSONAL_INFO.email} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Glow Backdrop */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-white/10 text-xs font-mono text-rose-400 mb-4">
          <Mail className="w-3.5 h-3.5" />
          <span>Let&apos;s Build Together</span>
        </div>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Get In Touch
        </h2>
        <p className="mt-4 text-slate-400 max-w-xl text-base sm:text-lg">
          Interested in collaborating on AI research, machine learning systems, or high-performance software engineering?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Direct Info Card */}
        <div className="lg:col-span-5 glass-panel p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Contact Channels
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              Based in Pisa, Italy. Open to AI / Machine Learning Engineer, Research, Data Engineering, and Python Full-Stack roles globally and across Europe.
            </p>

            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/70 border border-white/5 group">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                      Email
                    </p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm text-slate-200 hover:text-indigo-300 font-mono"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/70 border border-white/5">
                <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                    Phone
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 font-mono">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/70 border border-white/5">
                <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                    Location
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links & Direct Mail */}
          <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-panel text-slate-300 hover:text-cyan-400 hover:border-cyan-400/30 transition-all cursor-pointer"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-panel text-slate-300 hover:text-indigo-400 hover:border-indigo-400/30 transition-all cursor-pointer"
                title="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>

            <a
              href={`mailto:${PERSONAL_INFO.email}?subject=Inquiry%20regarding%20AI%20%2F%20ML%20Role`}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-indigo-600/30 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Email Direct</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Direct Message Form */}
        <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-2">
            Send a Direct Message
          </h3>
          <p className="text-slate-400 text-sm mb-6">
            Leave a note regarding projects, research collaboration, or career opportunities.
          </p>

          {isSubmitted ? (
            <div className="p-8 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">
                Message Sent!
              </h4>
              <p className="text-xs text-slate-300 mt-1 max-w-sm">
                Thank you for reaching out! Teja has been notified by email and will respond directly to{" "}
                <span className="font-mono text-emerald-300">{submittedEmail || "your email"}</span>.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="mt-5 px-4 py-2 rounded-lg text-xs font-mono text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/10 transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot field for bot filtering */}
              <input
                type="text"
                name="website"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-slate-400 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={120}
                    disabled={isSubmitting}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g., Alex Reed"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/60 transition-all placeholder:text-slate-600 disabled:opacity-60"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-slate-400 mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    disabled={isSubmitting}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/60 transition-all placeholder:text-slate-600 disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-slate-400 mb-1.5"
                >
                  Message / Project Scope
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={5000}
                  disabled={isSubmitting}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about the role, research scope, or system architecture you want to discuss..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white text-sm focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/60 transition-all placeholder:text-slate-600 resize-none disabled:opacity-60"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-950/50 border border-rose-500/30 flex items-start gap-2.5 text-xs text-rose-200"
                >
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p>{errorMsg}</p>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-block font-mono text-cyan-300 underline hover:text-cyan-200"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-indigo-500 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/30 hover:opacity-95 transition-opacity cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
