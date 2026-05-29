import React, { useState, useEffect } from "react";
import { ShieldCheck, ArrowRight, Sparkles, AlertTriangle, Play, BookOpen, Brain, Languages, Binary, Cpu, Fingerprint, RefreshCw } from "lucide-react";
import { motion } from "motion/react";

interface LandingPageProps {
  onStartScanning: () => void;
  onOpenAuth: () => void;
  setCurrentTab: (tab: string) => void;
}

export default function LandingPage({ onStartScanning, onOpenAuth, setCurrentTab }: LandingPageProps) {
  // Counters animation helper
  const [scansCounter, setScansCounter] = useState(1402322);
  const [engineLoad, setEngineLoad] = useState(0.992);

  useEffect(() => {
    const scanInterval = setInterval(() => {
      setScansCounter(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);

    const loadInterval = setInterval(() => {
      setEngineLoad(prev => Math.min(1, Math.max(0.95, prev + (Math.random() * 0.01 - 0.005))));
    }, 5000);

    return () => {
      clearInterval(scanInterval);
      clearInterval(loadInterval);
    };
  }, []);

  const features = [
    {
      icon: <Brain className="h-6 w-6 text-brand-cyan" />,
      title: "AI Semantic Detection",
      desc: "Recognizes vocabulary alterations and thematic mapping. Traditional comparison software fails when authors rearrange phrases — TruthTrace decrypts the cognitive blueprint instead.",
    },
    {
      icon: <Languages className="h-6 w-6 text-brand-purple" />,
      title: "Multi-Language Processing",
      desc: "Scans translating networks. Traces instances where foreign languages are generated, rewritten, and integrated locally without direct source acknowledgment.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-brand-emerald" />,
      title: "AI Writing Classifier",
      desc: "Classifies whether prose originates from neural systems (such as GPT-4, Gemini, Claude) by isolating perplexity and burstiness signatures with high confidence.",
    },
    {
      icon: <RefreshCw className="h-6 w-6 text-brand-rose" />,
      title: "Rewrite Masking Detection",
      desc: "Detects synonym-swapping generators, paraphasing utilities, and academic spin bots. Unmasks attempts to disguise duplicate documentation.",
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-brand-cyan" />,
      title: "Citation Integrity Verification",
      desc: "Verifies standard citation mapping and context validation. Alerts administrative monitors about false bibliography links or circular references.",
    },
    {
      icon: <Binary className="h-6 w-6 text-brand-emerald" />,
      title: "Blockchain Proof Ledger",
      desc: "Cryptographically stakes scanned documents as non-fungible original hashes on an immutable distributed validation register for absolute priority proof.",
    },
  ];

  return (
    <div className="relative min-h-screen text-slate-100 cyber-grid overflow-hidden pb-16">
      
      {/* Absolute floating ambient spots */}
      <div className="absolute top-10 left-10 h-[500px] w-[500px] rounded-full bg-brand-cyan/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-40 right-10 h-[400px] w-[400px] rounded-full bg-brand-purple/5 blur-[140px] pointer-events-none" />

      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 pt-16 md:pt-24 pb-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Futuristic Top Tag */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2"
            >
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>Next-Gen Semantic Detection Active</span>
            </motion.div>

            {/* Big Headlines */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              Detect Plagiarism <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500">
                Beyond Copy-Paste.
              </span>
            </motion.h1>

            {/* Small Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-base text-slate-400 leading-relaxed font-sans max-w-xl"
            >
              TruthTrace uses neural linguistic processing to identify rephrased content, AI-generated text, and structural mimicry across 100+ languages.
            </motion.p>

            {/* CTA Elements */}
            <motion.div
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={onStartScanning}
                className="px-8 py-4 bg-white text-slate-950 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-cyan-50 transition-all shadow-xl cursor-pointer"
              >
                <span>Start Free Scan</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              
              <button 
                onClick={() => setCurrentTab("demo")}
                className="px-8 py-4 bg-slate-900/50 border border-slate-700 text-slate-300 font-bold rounded-xl hover:bg-slate-800 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Play className="h-4 w-4 fill-current text-cyan-400" />
                <span>Watch Demo Console</span>
              </button>
            </motion.div>
          </div>

          {/* Right Dashboard Preview Column */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 shadow-2xl relative z-20 text-left">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-sm">Thesis_Draft_V4.docx</h3>
                    <p className="text-xs text-slate-500">Scanned 2 minutes ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black text-rose-500 tracking-tighter">14.2%</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Similarity</div>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs leading-relaxed">
                <p className="text-slate-400">The integration of <span className="bg-rose-500/20 text-rose-400 border-b border-rose-500">decentralized ledger technology</span> provides a robust framework for verification.</p>
                <p className="text-slate-300">Recent advancements in neural networks have enabled machines to perceive contextual nuances previously reserved for human cognition.</p>
                <p className="text-slate-400">However, the <span className="bg-cyan-500/20 text-cyan-400 border-b border-cyan-500">ethical implications of generative models</span> remain a subject of intense debate.</p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <div className="text-slate-500 text-[10px] uppercase font-bold mb-1 leading-none">AI Ratio</div>
                  <div className="text-white font-bold text-sm">88%</div>
                  <div className="w-full h-1 bg-slate-700 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-cyan-400 w-[88%]"></div>
                  </div>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <div className="text-slate-500 text-[10px] uppercase font-bold mb-1 leading-none">Spin-bots</div>
                  <div className="text-white font-bold text-sm">LOW</div>
                  <div className="w-full h-1 bg-slate-700 rounded-full mt-2 overflow-hidden">
                    <div className="h-full bg-green-400 w-[15%]"></div>
                  </div>
                </div>
                <div className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                  <div className="text-slate-500 text-[10px] uppercase font-bold mb-1 leading-none">Sources</div>
                  <div className="text-white font-bold text-sm">12</div>
                  <div className="flex gap-1 mt-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-rose-500"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-600"></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Action Cards */}
            <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-cyan-500/20 blur-2xl rounded-full" />
            <div className="absolute bottom-6 -left-6 bg-slate-900 border border-slate-700 p-4 rounded-2xl shadow-xl z-30 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Human Verified</span>
                <span className="text-sm font-bold text-white block">Authenticity 99.2%</span>
              </div>
            </div>
          </div>

        </div>

        {/* Floating cards / Telemetry values overlay */}
        <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          
          <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/65 text-left text-glow-cyan">
            <p className="text-[10px] font-mono text-neutral-400 tracking-wider uppercase">VALIDATIONS REGISTERED</p>
            <p className="text-2xl font-bold font-display text-white mt-1">{scansCounter.toLocaleString()}</p>
            <div className="h-1 w-full bg-linear-to-r from-brand-cyan to-transparent rounded mt-2" />
          </div>

          <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/65 text-left text-glow-purple">
            <p className="text-[10px] font-mono text-neutral-400 tracking-wider uppercase">AI DETECT ENGINE RELIABILITY</p>
            <p className="text-2xl font-bold font-display text-white mt-1">{(engineLoad * 100).toFixed(3)}%</p>
            <div className="h-1 w-full bg-linear-to-r from-brand-purple to-transparent rounded mt-2" />
          </div>

          <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/65 text-left text-glow-cyan">
            <p className="text-[10px] font-mono text-neutral-400 tracking-wider uppercase">DECENTRALIZED NODE HASHRATE</p>
            <p className="text-2xl font-bold font-display text-white mt-1">428 TH/s</p>
            <div className="h-1 w-full bg-linear-to-r from-brand-emerald to-transparent rounded mt-2" />
          </div>

          <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/65 text-left text-glow-purple">
            <p className="text-[10px] font-mono text-neutral-400 tracking-wider uppercase">MEDIAN SPEED LATENCY</p>
            <p className="text-2xl font-bold font-display text-white mt-1">4.1s</p>
            <div className="h-1 w-full bg-linear-to-r from-brand-rose to-transparent rounded mt-2" />
          </div>

        </div>

      </div>

      {/* Trusted By Section */}
      <div className="py-12 bg-neutral-950/30 border-y border-neutral-900/60 text-center relative z-10">
        <p className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6">
          INTEQRITY NODE DEPLOYED FOR SECURE INSTITUTIONAL CLEARANCE
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 px-6 opacity-40 hover:opacity-80 transition duration-300">
          <span className="font-display text-sm md:text-lg font-extrabold tracking-wider text-white">
            ★ VERITAS UNIVERSITY
          </span>
          <span className="font-display text-sm md:text-lg font-extrabold tracking-wider text-white">
            ❖ MIT TELEMETRY
          </span>
          <span className="font-display text-sm md:text-lg font-extrabold tracking-wider text-white">
            ▲ KINETIC ACADEMY
          </span>
          <span className="font-display text-sm md:text-lg font-extrabold tracking-wider text-white">
            ⬢ STANFORD NEURAL LAB
          </span>
          <span className="font-display text-sm md:text-lg font-extrabold tracking-wider text-white">
            ◆ OXFORD LEDGER
          </span>
        </div>
      </div>

      {/* Feature Grids */}
      <div id="features" className="mx-auto max-w-7xl px-6 md:px-12 py-20 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-brand-purple">
            DEFENSIVE COMPLIANCE INFRASTRUCTURE
          </h2>
          <p className="font-display text-3xl md:text-5xl font-extrabold text-white mt-2">
            The Plagiarism Proving Deck
          </p>
          <p className="text-sm text-neutral-400 mt-4 leading-relaxed">
            While basic systems look for exact vocabulary strings, TruthTrace tracks syntactic entropy, stylistic fingerprints, and source alignments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-6 rounded-2xl glass-panel hover:bg-neutral-950/20 hover:border-brand-cyan/25 hover:shadow-[0_0_20px_rgba(6,182,212,0.06)] transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="h-12 w-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-brand-cyan transition duration-350">
                  {feat.icon}
                </div>
                <h3 className="font-display font-bold text-white text-lg tracking-wide mb-3">
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-400">
                  {feat.desc}
                </p>
              </div>
              
              <div className="h-1 w-full bg-neutral-900 rounded-full overflow-hidden mt-6">
                <div className="h-full w-0 group-hover:w-full bg-gradient-to-r from-brand-cyan to-brand-purple transition-all duration-750 ease-out" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}
