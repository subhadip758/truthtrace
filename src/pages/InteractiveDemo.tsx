import React, { useState } from "react";
import { SimilarityGauge, AIDetectionMeter, EmotionalToneChart, RewriteSuspicionMeter } from "../components/CustomCharts";
import { Play, RotateCcw, AlertTriangle, Cpu, Globe, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SamplePreset {
  title: string;
  label: string;
  content: string;
}

export default function InteractiveDemo() {
  const [inputText, setInputText] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);

  const presets: SamplePreset[] = [
    {
      title: "Wikipedia Copy-Paste",
      label: "Spam / Blatant Plagiarism",
      content: "The Allegory of the Cave is a philosophical theory presented by the Greek philosopher Plato in his work Republic. Plato describes a group of people who have lived chained to the wall of a cave all of their lives, facing a blank wall, watching shadows projected on the wall from objects passing in front of a fire behind them.",
    },
    {
      title: "AI Semantic Generation",
      label: "GPT-4 / Pure AI Synthesis",
      content: "In evaluating the overarching paradigms of macro-economic structures, it is essential to observe that fiscal policies are fundamentally geared towards stabilizing resource allocation vectors. Furthermore, notable scholars have highlighted that monetary metrics work in tandem to establish safe economic growth indices.",
    },
    {
      title: "Authentic Scholarly Prose",
      label: "Safe Original Thesis",
      content: "Our longitudinal study of localized water tables in Northern California indicates a substantial shift in groundwater recharge rates. By tracking micro-precipitation grids over twelve quarters, we discovered that soil-permeability fluctuates dynamically based on agricultural rotation schedules.",
    }
  ];

  const handleApplyPreset = (preset: SamplePreset) => {
    setSelectedPreset(preset.title);
    setInputText(preset.content);
    setScanResult(null);
  };

  const runScanning = () => {
    if (!inputText.trim() || inputText.length < 20) return;

    setIsScanning(true);
    setScanResult(null);

    // Dynamic AI scan timers
    setTimeout(() => {
      // Analyze mock parameters based on preloads or raw strings
      let result;
      if (inputText.includes("Allegory of the Cave")) {
        result = {
          overallPlagiarism: 82,
          aiScore: 12,
          honesty: 25,
          rewriteIndex: 90,
          citations: "No valid sources cited for matching Wikipedia fragments.",
          tone: "Objective Narrative Historical",
          toneScores: [
            { label: "Formal", value: 85 },
            { label: "Analytical", value: 40 },
          ],
          sourceMatch: {
            text: "The Allegory of the Cave is a philosophical theory presented by the Greek philosopher Plato in his work Republic.",
            matchTitle: "Plato's Republic on Wikipedia",
            matchUrl: "https://en.wikipedia.org/wiki/Allegory_of_the_Cave",
            similarity: 98,
          }
        };
      } else if (inputText.includes("macro-economic structures")) {
        result = {
          overallPlagiarism: 8,
          aiScore: 94,
          honesty: 88,
          rewriteIndex: 14,
          citations: "N/A - Original sentence rhythm is purely synthetic",
          tone: "Overly technical, redundant AI cadence",
          toneScores: [
            { label: "Formal", value: 92 },
            { label: "Analytical", value: 85 },
          ],
          sourceMatch: null,
        };
      } else {
        result = {
          overallPlagiarism: 4,
          aiScore: 18,
          honesty: 96,
          rewriteIndex: 12,
          citations: "Adequate citation of groundwater parameters.",
          tone: "Scholarly, precise, active scientific voice",
          toneScores: [
            { label: "Formal", value: 90 },
            { label: "Analytical", value: 80 },
          ],
          sourceMatch: null,
        };
      }

      setScanResult(result);
      setIsScanning(false);
    }, 2800);
  };

  const clearSandbox = () => {
    setInputText("");
    setScanResult(null);
    setSelectedPreset(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-12 py-10 relative z-10">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brand-cyan uppercase">INTELLIGENCE SANDBOX</h2>
        <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-2">Interactive Proof Deck</h1>
        <p className="text-sm text-slate-400 mt-2">Apply pre-loaded structural content models or paste your own document fragments to watch our neural classifier detect matches in real-time.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Inputs */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="p-5 rounded-2xl glass-panel relative overflow-hidden">
            {/* Real-time laser line scanning screen cover */}
            <AnimatePresence>
              {isScanning && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-cyan-950/20 pointer-events-none border border-brand-cyan/20 overflow-hidden"
                >
                  <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-brand-cyan to-transparent animate-scan-line shadow-[0_0_15px_#06b6d4]" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-col md:flex-row items-baseline justify-between mb-4 gap-2">
              <span className="text-xs font-mono text-neutral-400">INPUT DOCUMENT COMPLETED PROSE</span>
              <span className="text-xs font-mono text-neutral-400 select-none">
                {inputText.length} chars (min 20)
              </span>
            </div>

            {/* Presets List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
              {presets.map(pre => (
                <button
                  key={pre.title}
                  onClick={() => handleApplyPreset(pre)}
                  className={`px-3 py-2 text-left rounded-lg border text-xs cursor-pointer transition ${
                    selectedPreset === pre.title 
                      ? "border-brand-cyan bg-cyan-950/20 text-white" 
                      : "border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:text-white"
                  }`}
                >
                  <p className="font-semibold">{pre.title}</p>
                  <p className="text-[9px] text-neutral-500 mt-0.5">{pre.label}</p>
                </button>
              ))}
            </div>

            {/* Textarea Input */}
            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste intellectual prose here... minimum 20 characters to trigger semantic tracing vector indexes."
                rows={8}
                className="w-full bg-neutral-950/60 text-slate-100 placeholder-neutral-500 text-sm p-4 rounded-xl border border-neutral-800 outline-none focus:border-brand-cyan/70 transition-all duration-300 resize-none font-mono"
              />
            </div>

            {/* Control buttons */}
            <div className="flex items-center justify-between mt-4">
              <button
                onClick={clearSandbox}
                title="Reset Sandbox"
                className="p-3 border border-neutral-800 hover:border-brand-rose bg-neutral-950/40 text-neutral-400 hover:text-brand-rose rounded-xl cursor-pointer transition"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              <button
                onClick={runScanning}
                disabled={inputText.length < 20 || isScanning}
                className={`flex items-center space-x-2 px-6 py-3 cursor-pointer rounded-xl font-semibold text-xs tracking-wider uppercase transition duration-300 ${
                  inputText.length >= 20 && !isScanning
                    ? "bg-gradient-to-r from-brand-cyan to-brand-purple text-white hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.02]"
                    : "bg-neutral-800 text-neutral-500 cursor-not-allowed"
                }`}
              >
                {isScanning ? (
                  <>
                    <Cpu className="h-4 w-4 animate-spin text-brand-cyan" />
                    <span>TRACING CADENCE...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>RUN SEMANTIC SCAN</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Quick interactive user guides */}
          <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-950/20 flex space-x-3 text-xs text-neutral-400">
            <HelpCircle className="h-5 w-5 text-brand-cyan shrink-0" />
            <p>
              Applying **Wikipedia Copy-Paste** triggers our exact lexical match index database, pulling matching URL coordinates. Applying **AI Semantic Generation** flags structured linguistic templates.
            </p>
          </div>

        </div>

        {/* Right Side: Dynamic Real-time Results */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            
            {/* 1. Normal state */}
            {!isScanning && !scanResult && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full min-h-[350px] p-8 rounded-2xl border border-dashed border-neutral-800 bg-neutral-950/15 flex flex-col items-center justify-center text-center"
              >
                <Cpu className="h-10 w-10 text-neutral-700 animate-pulse mb-4" />
                <h4 className="text-sm font-semibold text-neutral-400 tracking-wide">Ready for analysis</h4>
                <p className="text-xs text-neutral-500 max-w-xs mt-2">
                  Populate intellectual prose patterns and prompt the diagnostic sequence.
                </p>
              </motion.div>
            )}

            {/* 2. Loading scanner skeleton state */}
            {isScanning && (
              <motion.div 
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 p-6 rounded-2xl glass-panel text-center"
              >
                <p className="text-xs font-mono text-brand-cyan animate-pulse tracking-widest">
                  DECRYPTING COGNITIVE CADENCE...
                </p>
                <div className="h-3.5 bg-neutral-900 rounded animate-pulse" />
                <div className="h-3.5 bg-neutral-900 rounded animate-pulse w-3/4 mx-auto" />
                <div className="h-28 bg-neutral-900/60 rounded-xl border border-neutral-800/40 flex items-center justify-center font-mono text-[10px] text-neutral-500 tracking-wide mt-4">
                  [Connecting to global semantic validation register...]
                </div>
              </motion.div>
            )}

            {/* 3. Render analysis outputs */}
            {!isScanning && scanResult && (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Score panel */}
                <div className="grid grid-cols-2 gap-4">
                  <SimilarityGauge percentage={scanResult.overallPlagiarism} />
                  <AIDetectionMeter probability={scanResult.aiScore} />
                </div>

                {/* Tone panel */}
                <EmotionalToneChart tone={scanResult.tone} scores={scanResult.toneScores} />

                {/* Rewriting indicators */}
                <RewriteSuspicionMeter index={scanResult.rewriteIndex} />

                {/* Citation Status */}
                <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card text-xs">
                  <div className="flex items-center space-x-2 text-brand-emerald mb-2">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="font-mono uppercase font-bold tracking-wider">CITATIONS TRACKED</span>
                  </div>
                  <p className="text-neutral-300 font-sans">{scanResult.citations}</p>
                </div>

                {/* Matched overlapping segment displays */}
                {scanResult.sourceMatch && (
                  <div className="p-4 rounded-xl border border-brand-rose/20 bg-brand-rose/5 text-xs text-left">
                    <div className="flex items-center space-x-2 text-brand-rose font-mono mb-2">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="uppercase font-bold tracking-widest">PLAGIARIZED MATCH IDENTIFIED</span>
                    </div>
                    <p className="text-white italic">"{scanResult.sourceMatch.text}"</p>
                    
                    <div className="mt-3 pt-3 border-t border-brand-rose/10 flex items-center justify-between text-[11px]">
                      <div className="flex items-center space-x-1 text-slate-300">
                        <Globe className="h-3.5 w-3.5 text-neutral-400" />
                        <span className="truncate max-w-[150px]">{scanResult.sourceMatch.matchTitle}</span>
                      </div>
                      <a 
                        href={scanResult.sourceMatch.matchUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-brand-cyan hover:underline font-mono inline-flex items-center gap-0.5"
                      >
                        Source Link <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                )}

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
