"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import AnimatedText from "@/components/ui/AnimatedText";
import { CheckCircle, AlertCircle } from "lucide-react";

const goals = [
  { value: "endurance", label: "Endurance Running" },
  { value: "strength", label: "Strength Training" },
  { value: "hyrox", label: "Hyrox" },
  { value: "general", label: "General Health & Fitness" },
];

const experiences = [
  "Complete beginner — just getting started",
  "Some experience — been training inconsistently",
  "Intermediate — training regularly for 1+ year",
  "Advanced — competitive athlete",
];

export default function ContactPage() {
  const submitInquiry = useMutation(api.inquiries.submit);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "",
    experience: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.goal || !form.message) return;

    setStatus("loading");
    try {
      await submitInquiry({
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        goal: form.goal,
        experience: form.experience || undefined,
        message: form.message,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-16 px-6 relative">
        <div className="absolute top-20 left-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent text-xs font-semibold uppercase tracking-[0.3em] mb-6 flex items-center gap-3"
          >
            <span className="w-6 h-px bg-accent" />
            Apply for Coaching
          </motion.p>
          <AnimatedText
            text={"LET'S\nTALK."}
            className="font-display text-[clamp(3rem,8vw,8rem)] text-white mb-6"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-text-muted text-lg max-w-xl leading-relaxed"
          >
            Fill out the form below and I&apos;ll get back to you within 24 hours to
            set up a free discovery call. Limited spots — first come, first served.
          </motion.p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 px-6 pb-32">
        <div className="max-w-3xl mx-auto">
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center py-24"
            >
              <CheckCircle size={48} className="text-accent mb-6" />
              <h2 className="font-display text-4xl text-white mb-4">APPLICATION RECEIVED</h2>
              <p className="text-text-muted text-base leading-relaxed max-w-md">
                Thanks, {form.name}! I&apos;ll review your application and reach out within
                24 hours to set up your discovery call. Speak soon.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Name + Email */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-text-muted mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-bg-card border border-border text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors duration-200 placeholder:text-text-dim"
                    placeholder="Cole Besterfield"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-text-muted mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-bg-card border border-border text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors duration-200 placeholder:text-text-dim"
                    placeholder="cole@example.com"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-muted mb-2">
                  Phone (optional)
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-bg-card border border-border text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors duration-200 placeholder:text-text-dim"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              {/* Goal */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-muted mb-3">
                  Primary Goal *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {goals.map((g) => (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => setForm({ ...form, goal: g.value })}
                      className={`px-4 py-3 text-xs font-semibold uppercase tracking-widest border transition-all duration-200 text-left ${
                        form.goal === g.value
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-border text-text-muted hover:border-white/30"
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-muted mb-2">
                  Training Experience
                </label>
                <select
                  value={form.experience}
                  onChange={(e) => setForm({ ...form, experience: e.target.value })}
                  className="w-full bg-bg-card border border-border text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors duration-200 appearance-none cursor-pointer"
                >
                  <option value="">Select your experience level</option>
                  {experiences.map((exp) => (
                    <option key={exp} value={exp}>
                      {exp}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-text-muted mb-2">
                  Tell Me About Your Goals *
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full bg-bg-card border border-border text-white px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors duration-200 resize-none placeholder:text-text-dim"
                  placeholder="What are you training for? What's your current situation? What's holding you back?"
                />
              </div>

              {status === "error" && (
                <div className="flex items-center gap-3 text-sm text-red-400">
                  <AlertCircle size={16} />
                  Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 bg-accent text-white text-sm font-semibold uppercase tracking-widest hover:bg-accent-hover transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Submitting..." : "Submit Application"}
              </button>

              <p className="text-center text-xs text-text-dim">
                I respond to every application within 24 hours. No spam, ever.
              </p>
            </motion.form>
          )}
        </div>
      </section>
    </>
  );
}
