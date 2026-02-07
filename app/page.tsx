"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { WaitlistModal } from "@/components/WaitlistModal";
import { motion, AnimatePresence } from "framer-motion";

// ---- SVG LOGO COMPONENT ----
const SentinelLogo = ({ size = 32 }) => (
  <div className="flex items-center gap-3">
    <img 
      src="/sentinel.svg" 
      alt="Sentinel AI Logo" 
      width={size} 
      height={size}
    />
    <span className="font-bold text-xl tracking-wide bg-linear-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
      Sentinel AI
    </span>
  </div>
);

export default function SentinelLanding() {
  const [selectedMode, setSelectedMode] = useState(0);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);
  const [isWaitlistModalOpen, setIsWaitlistModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 text-white overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.06, 0.03],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 -right-20 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.04, 0.08, 0.04],
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-violet-500 rounded-full blur-3xl"
        />
      </div>

      {/* LAUNCHING SOON BANNER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-linear-to-r from-amber-500/20 to-orange-500/20 border-b border-amber-500/30 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-3 text-center">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <span className="text-xl sm:text-2xl">🚀</span>
            <span className="text-xs sm:text-sm font-semibold text-amber-200">
              Launching Soon — Join our waitlist
            </span>
          </div>
        </div>
      </motion.div>

      {/* NAV */}
      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 flex justify-between items-center backdrop-blur-sm">
        <SentinelLogo size={32} />
        <div className="hidden md:flex gap-8 text-sm text-slate-300 items-center">
          {["Platform", "Guardian Suite", "Analytics", "Roadmap"].map((item) => (
            <motion.span
              key={item}
              whileHover={{ scale: 1.05, color: "#a5f3fc" }}
              className="cursor-pointer transition-colors"
            >
              {item}
            </motion.span>
          ))}
          <Button size="sm" className="rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 border-0" onClick={() => setIsWaitlistModalOpen(true)}>
            Join Waitlist
          </Button>
        </div>
        <Button size="sm" className="md:hidden rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 border-0 text-xs">
          Join
        </Button>
      </nav>

      {/* HERO */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4 sm:mb-6">
              <span className="bg-linear-to-r from-white via-cyan-100 to-violet-100 bg-clip-text text-transparent">
                Interview Intelligence
              </span>
              <br />
              <span className="bg-linear-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-transparent">
                That Feels Human.
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed mb-6 sm:mb-8">
              Eliminate the "robotic" feel of automated interviews while maintaining elite-level integrity.
              Sentinel deploys adaptive AI personas with real-time behavioral monitoring to transform your hiring pipeline.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
              <Button className="rounded-xl px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-lg bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 border-0 shadow-lg shadow-orange-500/50" onClick={() => setIsWaitlistModalOpen(true)}>
                Join Early Access
              </Button>
              <Button variant="outline" className="rounded-xl px-6 sm:px-8 py-4 sm:py-6 text-sm sm:text-lg border-2 border-amber-500/50 hover:bg-amber-500/10">
                Learn More
              </Button>
            </div>

            <div className="p-3 sm:p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 mb-6">
              <div className="text-xs sm:text-sm text-amber-200">
                <span className="font-semibold">Beta Launch: Q1 2026</span> — Limited early access spots available
              </div>
            </div>

            <div className="flex flex-wrap gap-4 sm:gap-8 text-xs sm:text-sm">
              {[
                ["🔒", "SOC 2 Compliant"],
                ["⚡", "Real-time Processing"],
                ["🌐", "Multi-language Ready"]
              ].map(([icon, text], i) => (
                <div key={i} className="flex items-center gap-2 text-slate-400">
                  <span className="text-base sm:text-lg">{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* GLASS INFO PANEL - Enhanced */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative bg-linear-to-br from-white/10 to-white/5 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl"
        >
          <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 to-violet-500/10 rounded-3xl" />

          <div className="relative">
            <h3 className="text-xl sm:text-2xl font-bold mb-6 bg-linear-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
              Operational Impact
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {[
                ["3x", "Screening Throughput", "from-cyan-400 to-cyan-600"],
                ["↓40%", "Interview Fraud", "from-pink-400 to-pink-600"],
                ["24/7", "Candidate Coverage", "from-violet-400 to-violet-600"],
                ["<2min", "Insight Delivery", "from-emerald-400 to-emerald-600"],
              ].map(([metric, label, gradient], i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 rounded-2xl bg-white/5 border border-white/10"
                >
                  <div className={`text-3xl font-bold bg-linear-to-r ${gradient} bg-clip-text text-transparent`}>
                    {metric}
                  </div>
                  <div className="text-sm text-slate-300 mt-2">{label}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-linear-to-r from-cyan-500/10 to-violet-500/10 border border-cyan-500/30">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-slate-200">
                  <strong className="text-emerald-400">1,247</strong> interviews conducted today
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* DIFFICULTY MODES SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-linear-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
            Adaptive Difficulty Modes
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
            Three calibrated interview personas that adapt to role complexity and candidate experience level
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {[
            {
              level: "Level 1",
              title: "Entry",
              color: "from-emerald-400 to-teal-500",
              icon: "🌱",
              focus: ["Soft Skills Assessment", "Biography & Background", "Enthusiasm Evaluation", "Cultural Fit Analysis"],
              description: "Perfect for campus hiring and junior positions"
            },
            {
              level: "Level 2",
              title: "Professional",
              color: "from-cyan-400 to-blue-500",
              icon: "💼",
              focus: ["STAR Method Scenarios", "Mid-level Technicals", "Problem-solving Cases", "Leadership Potential"],
              description: "Designed for experienced professionals"
            },
            {
              level: "Level 3",
              title: "Expert",
              color: "from-violet-400 to-pink-500",
              icon: "🎯",
              focus: ["High-pressure Vetting", "Rapid-fire Logic Tests", "Stress Handling Analysis", "Advanced Architecture"],
              description: "Elite technical and leadership roles"
            }
          ].map((mode, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.03, y: -5 }}
              onClick={() => setSelectedMode(idx)}
              className={`cursor-pointer relative p-6 sm:p-8 rounded-3xl border-2 transition-all ${selectedMode === idx
                ? 'bg-white/10 border-white/30 shadow-2xl'
                : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
            >
              <div className="text-4xl sm:text-5xl mb-4">{mode.icon}</div>
              <div className="text-xs sm:text-sm font-semibold text-slate-400 mb-2">{mode.level}</div>
              <h3 className={`text-2xl sm:text-3xl font-bold mb-3 bg-linear-to-r ${mode.color} bg-clip-text text-transparent`}>
                {mode.title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm mb-6">{mode.description}</p>

              <div className="space-y-2">
                {mode.focus.map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <div className={`w-1.5 h-1.5 rounded-full bg-linear-to-r ${mode.color}`} />
                    {item}
                  </div>
                ))}
              </div>

              {selectedMode === idx && (
                <motion.div
                  layoutId="selected-mode"
                  className={`absolute inset-0 rounded-3xl bg-linear-to-r ${mode.color} opacity-10 -z-10`}
                />
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* GUARDIAN SUITE */}
      <section className="relative bg-linear-to-b from-slate-900/50 to-transparent border-y border-white/10 py-12 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-block px-3 sm:px-4 py-2 rounded-full bg-pink-500/20 border border-pink-500/30 mb-4 sm:mb-6">
              <span className="text-xs sm:text-sm font-medium text-pink-300">🛡️ Guardian Integrity Suite</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-linear-to-r from-pink-300 to-violet-300 bg-clip-text text-transparent">
              Real-time Behavioral Monitoring
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              Multimodal proctoring that maintains interview integrity without compromising candidate experience
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-12">
            {[
              {
                title: "Visual Monitoring",
                icon: "👁️",
                features: [
                  "AI-powered gaze tracking",
                  "External screen detection",
                  "Script reading identification",
                  "Posture analysis",
                  "Environment drift signals"
                ],
                color: "from-pink-500 to-rose-500"
              },
              {
                title: "Audio Fingerprinting",
                icon: "🎤",
                features: [
                  "Secondary voice detection",
                  "Whisper device identification",
                  "Acoustic anomaly analysis",
                  "Background noise filtering",
                  "Voice consistency tracking"
                ],
                color: "from-violet-500 to-purple-500"
              }
            ].map((monitor, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-xl"
              >
                <div className="text-4xl sm:text-5xl mb-4">{monitor.icon}</div>
                <h3 className={`text-xl sm:text-2xl font-bold mb-6 bg-linear-to-r ${monitor.color} bg-clip-text text-transparent`}>
                  {monitor.title}
                </h3>
                <div className="space-y-3">
                  {monitor.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                      <div className={`w-2 h-2 rounded-full bg-linear-to-r ${monitor.color}`} />
                      {feature}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Escalation Protocol */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-3xl bg-linear-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30"
          >
            <h3 className="text-xl sm:text-2xl font-bold mb-6 text-orange-300">⚠️ Three-Tier Escalation Protocol</h3>
            <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
              {[
                {
                  stage: "Warning 1",
                  action: "Verbal Reminder",
                  detail: '"Please look at the camera while answering"',
                  severity: "Low"
                },
                {
                  stage: "Warning 2",
                  action: "Formal Alert",
                  detail: "On-screen notification with timestamp",
                  severity: "Medium"
                },
                {
                  stage: "Termination",
                  action: "Session End",
                  detail: '"High-Risk" flag sent to recruiter',
                  severity: "Critical"
                }
              ].map((step, i) => (
                <div key={i} className="p-4 sm:p-6 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-xs sm:text-sm font-semibold text-orange-400 mb-2">{step.stage}</div>
                  <div className="text-base sm:text-lg font-bold text-white mb-2">{step.action}</div>
                  <div className="text-xs sm:text-sm text-slate-300 mb-3">{step.detail}</div>
                  <div className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${step.severity === "Low" ? "bg-yellow-500/20 text-yellow-300" :
                    step.severity === "Medium" ? "bg-orange-500/20 text-orange-300" :
                      "bg-red-500/20 text-red-300"
                    }`}>
                    {step.severity}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* AI PERSONA SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-linear-to-r from-cyan-300 to-emerald-300 bg-clip-text text-transparent">
            Human-Centric AI Personas
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
            Advanced MetaHuman avatars with micro-expressions that simulate active listening and genuine engagement
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="space-y-4 sm:space-y-6">
            {[
              {
                gesture: "Nodding",
                trigger: "Agreement keywords detected",
                impact: "Builds rapport and encourages elaboration"
              },
              {
                gesture: "Eye Contact",
                trigger: "Continuous during candidate speech",
                impact: "Creates authentic conversation feel"
              },
              {
                gesture: "Leaning Forward",
                trigger: "Key technical terms mentioned",
                impact: "Shows interest in expertise areas"
              },
              {
                gesture: "Thoughtful Pauses",
                trigger: "Before follow-up questions",
                impact: "Mimics natural human processing"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 10 }}
                className="p-4 sm:p-6 rounded-2xl bg-linear-to-r from-white/5 to-white/10 border border-white/10"
              >
                <h4 className="text-lg sm:text-xl font-bold text-cyan-300 mb-2">{item.gesture}</h4>
                <div className="text-xs sm:text-sm text-slate-400 mb-2">Trigger: {item.trigger}</div>
                <div className="text-xs sm:text-sm text-slate-300">{item.impact}</div>
              </motion.div>
            ))}
          </div>

          <div className="relative">
            <div className="aspect-square rounded-3xl bg-linear-to-br from-cyan-500/20 to-violet-500/20 border border-white/20 flex items-center justify-center backdrop-blur-xl">
              <div className="text-center px-4">
                <div className="text-6xl sm:text-8xl mb-4 sm:mb-6">🤖</div>
                <div className="text-lg sm:text-2xl font-bold mb-2">Powered by</div>
                <div className="text-sm sm:text-lg text-slate-300">Unreal Engine MetaHuman</div>
                <div className="text-sm sm:text-lg text-slate-300">+ HeyGen Interactive API</div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 px-4 sm:px-6 py-2 sm:py-3 rounded-2xl bg-linear-to-r from-emerald-500 to-teal-500 font-bold shadow-xl text-xs sm:text-sm">
              Choose: Corporate or Casual
            </div>
          </div>
        </div>
      </section>

      {/* POST-INTERVIEW ANALYTICS */}
      <section className="relative bg-linear-to-b from-transparent to-slate-900/50 border-y border-white/10 py-12 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-linear-to-r from-violet-300 to-pink-300 bg-clip-text text-transparent">
              Instant Analytics Dashboard
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              Comprehensive candidate evaluation delivered in real-time to your hiring dashboard
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                metric: "Sentiment Score",
                description: "Confidence and clarity analysis",
                icon: "😊",
                color: "from-emerald-400 to-teal-500",
                sample: "87/100"
              },
              {
                metric: "Technical Accuracy",
                description: "JD requirement alignment",
                icon: "🎯",
                color: "from-cyan-400 to-blue-500",
                sample: "92%"
              },
              {
                metric: "Integrity Log",
                description: "Timestamped warning report",
                icon: "🛡️",
                color: "from-violet-400 to-purple-500",
                sample: "0 Flags"
              }
            ].map((analytic, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, rotate: 1 }}
                className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-xl"
              >
                <div className="text-4xl sm:text-6xl mb-4">{analytic.icon}</div>
                <h3 className={`text-lg sm:text-2xl font-bold mb-2 bg-linear-to-r ${analytic.color} bg-clip-text text-transparent`}>
                  {analytic.metric}
                </h3>
                <p className="text-slate-300 mb-4 text-xs sm:text-sm">{analytic.description}</p>
                <div className={`text-2xl sm:text-4xl font-bold bg-linear-to-r ${analytic.color} bg-clip-text text-transparent`}>
                  {analytic.sample}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-6 sm:p-8 rounded-3xl bg-linear-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/30"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg sm:text-2xl font-bold mb-2">📊 Encrypted Data Pipeline</h3>
                <p className="text-xs sm:text-sm text-slate-300">All candidate data is encrypted end-to-end and delivered instantly to your ATS</p>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-4">
                {["Greenhouse", "Lever", "Workday"].map((ats, i) => (
                  <div key={i} className="px-3 sm:px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-xs sm:text-sm font-medium whitespace-nowrap">
                    {ats}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TECHNICAL STACK */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-linear-to-r from-orange-300 to-pink-300 bg-clip-text text-transparent">
            Enterprise-Grade Technology Stack
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
            Built on cutting-edge AI infrastructure for reliability, scalability, and security
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              category: "LLM Engine",
              tech: "Gemini 1.5 Pro",
              feature: "Long-context memory",
              icon: "🧠"
            },
            {
              category: "Avatar Layer",
              tech: "MetaHuman",
              feature: "Gesture syncing",
              icon: "🎭"
            },
            {
              category: "Proctoring",
              tech: "MediaPipe",
              feature: "Iris & skeletal tracking",
              icon: "👁️"
            },
            {
              category: "Security",
              tech: "Browser Lock API",
              feature: "Session isolation",
              icon: "🔒"
            }
          ].map((tech, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-4 sm:p-6 rounded-2xl bg-linear-to-br from-white/10 to-white/5 border border-white/20 text-center"
            >
              <div className="text-3xl sm:text-5xl mb-4">{tech.icon}</div>
              <div className="text-xs sm:text-sm text-slate-400 mb-2">{tech.category}</div>
              <div className="text-base sm:text-xl font-bold mb-2">{tech.tech}</div>
              <div className="text-xs sm:text-sm text-slate-300">{tech.feature}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ROADMAP */}
      <section className="relative bg-linear-to-b from-slate-900/50 to-transparent border-y border-white/10 py-12 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-linear-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
              Product Roadmap
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
              Our journey from MVP to enterprise-scale platform
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-linear-to-b from-cyan-500 via-violet-500 to-pink-500 hidden md:block" />

            <div className="space-y-8 sm:space-y-16">
              {[
                {
                  phase: "Phase 1: MVP",
                  status: "✅ Completed",
                  features: [
                    "Text-to-speech AI interviewer",
                    "Basic proctoring (gaze + audio)",
                    "3 difficulty toggles",
                    "Core analytics dashboard"
                  ],
                  color: "from-emerald-400 to-teal-500",
                  position: "left"
                },
                {
                  phase: "Phase 2: Beta",
                  status: "🚧 In Progress",
                  features: [
                    "High-fidelity video avatars",
                    "Gesture-syncing technology",
                    "Advanced behavioral analytics",
                    "Custom persona builder"
                  ],
                  color: "from-cyan-400 to-blue-500",
                  position: "right"
                },
                {
                  phase: "Phase 3: Scale",
                  status: "📅 Q3 2026",
                  features: [
                    "Multi-language support (15+ languages)",
                    "Major ATS integrations",
                    "White-label solutions",
                    "API for custom workflows"
                  ],
                  color: "from-violet-400 to-pink-500",
                  position: "left"
                }
              ].map((phase, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: phase.position === "left" ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`relative grid md:grid-cols-2 gap-6 sm:gap-8 ${phase.position === "right" ? "md:grid-flow-dense" : ""}`}
                >
                  <div className={phase.position === "right" ? "md:col-start-2" : ""}>
                    <div className="p-6 sm:p-8 rounded-3xl bg-linear-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-xl">
                      <div className="text-xs sm:text-sm font-semibold text-slate-400 mb-2">{phase.status}</div>
                      <h3 className={`text-2xl sm:text-3xl font-bold mb-6 bg-linear-to-r ${phase.color} bg-clip-text text-transparent`}>
                        {phase.phase}
                      </h3>
                      <div className="space-y-3">
                        {phase.features.map((feature, j) => (
                          <div key={j} className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                            <div className={`w-2 h-2 rounded-full bg-linear-to-r ${phase.color}`} />
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className={`w-6 h-6 rounded-full bg-linear-to-r ${phase.color} border-4 border-slate-900`} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 bg-linear-to-r from-pink-300 to-orange-300 bg-clip-text text-transparent">
            Proven Use Cases
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto px-2">
            Transforming recruitment across industries and hiring scenarios
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              title: "Campus Hiring",
              description: "High-volume automation",
              icon: "🎓",
              stats: "500+ candidates/day",
              color: "from-emerald-400 to-teal-500"
            },
            {
              title: "Technical Screening",
              description: "Remote validation",
              icon: "💻",
              stats: "95% accuracy rate",
              color: "from-cyan-400 to-blue-500"
            },
            {
              title: "Enterprise Pre-screening",
              description: "Pipeline acceleration",
              icon: "🏢",
              stats: "60% time reduction",
              color: "from-violet-400 to-purple-500"
            }
          ].map((useCase, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, rotate: 2 }}
              onHoverStart={() => setHoveredFeature(i)}
              onHoverEnd={() => setHoveredFeature(null)}
              className="relative p-6 sm:p-8 rounded-3xl bg-linear-to-br from-white/10 to-white/5 border border-white/20 backdrop-blur-xl overflow-hidden"
            >
              <div className="text-4xl sm:text-6xl mb-4">{useCase.icon}</div>
              <h3 className={`text-xl sm:text-2xl font-bold mb-2 bg-linear-to-r ${useCase.color} bg-clip-text text-transparent`}>
                {useCase.title}
              </h3>
              <p className="text-slate-300 mb-4 text-xs sm:text-sm">{useCase.description}</p>
              <div className="text-base sm:text-lg font-semibold text-cyan-300">{useCase.stats}</div>

              <AnimatePresence>
                {hoveredFeature === i && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`absolute inset-0 bg-linear-to-br ${useCase.color} opacity-10 -z-10`}
                  />
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative max-w-5xl mx-auto text-center px-6 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-12 rounded-3xl bg-linear-to-br from-cyan-500/20 to-violet-500/20 border border-white/20 backdrop-blur-2xl"
        >
          <h2 className="text-5xl font-bold mb-6 bg-linear-to-r from-white to-cyan-100 bg-clip-text text-transparent">
            Transform Your Interview Infrastructure
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Deploy adaptive AI interview agents and integrity monitoring into your recruitment pipeline within weeks — not quarters.
          </p>
          <div className="flex gap-4 justify-center">
            <Button className="px-10 py-6 text-lg rounded-xl bg-linear-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 border-0 shadow-2xl shadow-orange-500/50">
              Request Early Access
            </Button>
            <Button variant="outline" className="px-10 py-6 text-lg rounded-xl border-2 border-amber-500/50 hover:bg-amber-500/10">
              Get Notified
            </Button>
          </div>

          <div className="mt-8 flex gap-8 justify-center text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <span className="text-amber-400">✓</span>
              Limited beta spots available
            </div>
            <div className="flex it50% offflex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              14-day free trial
            </div>
            <div className="flex items-center gap-2">
              <span className="text-emerald-400">✓</span>
              Cancel anytime
            </div>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="relative border-t border-slate-800 bg-slate-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8 sm:mb-12">
            <div>
              <SentinelLogo size={24} />
              <p className="mt-4 text-slate-400 text-xs sm:text-sm">
                Elite AI-driven recruitment platform eliminating robotic interviews.
              </p>
            </div>

            {[
              {
                title: "Product",
                links: ["Platform", "Guardian Suite", "Analytics", "Integrations", "Pricing"]
              },
              {
                title: "Resources",
                links: ["Documentation", "API Reference", "Case Studies", "Blog", "Support"]
              },
              {
                title: "Company",
                links: ["About", "Careers", "Privacy", "Terms", "Contact"]
              }
            ].map((section, i) => (
              <div key={i}>
                <h4 className="font-semibold mb-4 text-sm sm:text-base">{section.title}</h4>
                <div className="space-y-2">
                  {section.links.map((link, j) => (
                    <div key={j} className="text-slate-400 text-xs sm:text-sm hover:text-cyan-400 cursor-pointer transition-colors">
                      {link}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 sm:pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-slate-400 text-xs sm:text-sm">
              © {new Date().getFullYear()} Sentinel Interview AI. All rights reserved.
            </span>
            <div className="flex gap-4 sm:gap-6">
              {["Twitter", "LinkedIn", "GitHub"].map((social, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.1, color: "#06b6d4" }}
                  className="text-slate-400 text-xs sm:text-sm cursor-pointer transition-colors"
                >
                  {social}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Waitlist Modal */}
      <WaitlistModal isOpen={isWaitlistModalOpen} onClose={() => setIsWaitlistModalOpen(false)} />    </div>
  );
}