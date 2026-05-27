"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { profile } from "@/lib/data";
import { SectionLabel } from "@/components/ui/section-label";
import { GridBg, NoiseOverlay } from "@/components/ui/grid-bg";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Send, Mail, Github, Linkedin, MapPin, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSending(true);
    // Compose mailto fallback (no backend) + animate the cinematic submit
    setTimeout(() => {
      const subject = encodeURIComponent(`Transmission · ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setSending(false);
      setSent(true);
    }, 1100);
  };

  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <GridBg fade className="opacity-30" />
      <NoiseOverlay className="opacity-[0.06]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-500/8 blur-[160px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionLabel index="06" label="Transmit" scene="scene · uplink" />

        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-balance font-display text-4xl leading-[1.05] tracking-tight md:text-5xl lg:text-6xl">
              Send a{" "}
              <span className="text-gradient-cool">transmission</span>
              <br />
              into the future.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/60">
              For collaborations, opportunities, or to talk about intelligent
              systems — your signal will reach me directly.
            </p>

            <div className="mt-10 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3 text-white/80 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-electric-400/40 group-hover:bg-electric-500/10">
                  <Mail className="h-4 w-4" />
                </span>
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-white/80 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-electric-400/40 group-hover:bg-electric-500/10">
                  <Linkedin className="h-4 w-4" />
                </span>
                /in/deepak-p
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-white/80 transition-colors hover:text-white"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] group-hover:border-electric-400/40 group-hover:bg-electric-500/10">
                  <Github className="h-4 w-4" />
                </span>
                @Deepakdpk007
              </a>
              <div className="flex items-center gap-3 text-white/55">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                  <MapPin className="h-4 w-4" />
                </span>
                {profile.location}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={onSubmit}
              className="relative overflow-hidden rounded-2xl border border-white/8 bg-gradient-to-b from-white/[0.04] to-transparent p-6 md:p-8"
            >
              {/* Top scan */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-400/60 to-transparent" />
              {/* Brackets */}
              <div className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-electric-400/50" />
              <div className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-electric-400/50" />
              <div className="pointer-events-none absolute left-3 bottom-3 h-3 w-3 border-b border-l border-electric-400/50" />
              <div className="pointer-events-none absolute right-3 bottom-3 h-3 w-3 border-b border-r border-electric-400/50" />

              <div className="mb-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
                <span>› transmit.compose</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-electric-400 shadow-[0_0_10px_rgba(96,165,250,0.7)]" />
                  channel · open
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <FieldInput
                  label="callsign"
                  value={name}
                  onChange={setName}
                  placeholder="Your name"
                />
                <FieldInput
                  type="email"
                  label="frequency"
                  value={email}
                  onChange={setEmail}
                  placeholder="you@domain.com"
                />
              </div>
              <div className="mt-4">
                <FieldTextarea
                  label="payload"
                  value={message}
                  onChange={setMessage}
                  placeholder="Compose your transmission…"
                />
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/40">
                  encryption · ed25519
                </div>
                <MagneticButton variant="primary">
                  {sending ? (
                    <span className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black/70" />
                      transmitting
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Transmission
                      <Send className="h-3.5 w-3.5" />
                    </span>
                  )}
                </MagneticButton>
              </div>

              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Signal received. Your mail client should now open.
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function FieldInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="group block">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
        / {label}
      </span>
      <div className="relative mt-1">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          className="w-full rounded-lg border border-white/10 bg-black/30 px-3.5 py-3 text-[14px] text-white outline-none transition-all placeholder:text-white/25 focus:border-electric-400/60 focus:bg-black/50 focus:ring-2 focus:ring-electric-400/20"
        />
        <span className="pointer-events-none absolute inset-x-2.5 bottom-0 h-px scale-x-0 bg-gradient-to-r from-electric-400 via-cyan-400 to-neon-400 transition-transform duration-500 group-focus-within:scale-x-100" />
      </div>
    </label>
  );
}

function FieldTextarea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="group block">
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
        / {label}
      </span>
      <div className="relative mt-1">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required
          rows={5}
          className="w-full rounded-lg border border-white/10 bg-black/30 px-3.5 py-3 text-[14px] text-white outline-none transition-all placeholder:text-white/25 focus:border-electric-400/60 focus:bg-black/50 focus:ring-2 focus:ring-electric-400/20"
        />
        <span className="pointer-events-none absolute inset-x-2.5 bottom-0 h-px scale-x-0 bg-gradient-to-r from-electric-400 via-cyan-400 to-neon-400 transition-transform duration-500 group-focus-within:scale-x-100" />
      </div>
    </label>
  );
}
