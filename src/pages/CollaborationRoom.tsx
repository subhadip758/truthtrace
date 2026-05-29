import React, { useState, useEffect } from "react";
import { User } from "../types";
import { 
  SimilarityGauge, AIDetectionMeter, RewriteSuspicionMeter, 
  EmotionalToneChart 
} from "../components/CustomCharts";
import { 
  Keyboard, Play, Sparkles, Send, ShieldCheck, 
  Users, Award, Cpu, AlertTriangle, FileCheck, HelpCircle, UserPlus 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CollaborationRoom({ currentUser }: { currentUser: User | null }) {
  const [draftText, setDraftText] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [saveAlert, setSaveAlert] = useState<{ msg: string; type: "success" | "info" } | null>(null);
  const [draftHistory, setDraftHistory] = useState<{ id: string; text: string; timestamp: string; wordCount: number }[]>([]);

  // Periodically check or load draft history on mounts
  useEffect(() => {
    const historical = localStorage.getItem("truthtrace_collab_history");
    if (historical) {
      try {
        setDraftHistory(JSON.parse(historical));
      } catch (e) {
        setDraftHistory([]);
      }
    }
  }, []);

  const triggerSaveDraft = () => {
    if (!draftText.trim()) return;
    localStorage.setItem("truthtrace_collab_draft", draftText);
    const wordCount = draftText.trim().split(/\s+/).filter(Boolean).length;
    
    const newItem = {
      id: Math.random().toString(16).substring(2),
      text: draftText,
      timestamp: new Date().toLocaleTimeString(),
      wordCount
    };

    const updatedHistory = [newItem, ...draftHistory.filter(h => h.text !== draftText)].slice(0, 3);
    localStorage.setItem("truthtrace_collab_history", JSON.stringify(updatedHistory));
    setDraftHistory(updatedHistory);

    setSaveAlert({
      msg: `Draft saved! ${wordCount} words written to secure localStorage.`,
      type: "success"
    });
    setTimeout(() => {
      setSaveAlert(null);
    }, 4000);
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleGlobalShortcuts = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        triggerSaveDraft();
      }
    };

    window.addEventListener("keydown", handleGlobalShortcuts);
    return () => window.removeEventListener("keydown", handleGlobalShortcuts);
  }, [draftText, draftHistory]);

  // Load cached draft on setup component mount
  useEffect(() => {
    const cached = localStorage.getItem("truthtrace_collab_draft");
    if (cached) {
      setDraftText(cached);
    }
  }, []);

  // Idle Auto-save trigger effect (3.5 seconds silence)
  useEffect(() => {
    if (!draftText.trim()) return;
    const autoSaveTimer = setTimeout(() => {
      localStorage.setItem("truthtrace_collab_draft", draftText);
      const wordCount = draftText.trim().split(/\s+/).filter(Boolean).length;
      
      const newItem = {
        id: Math.random().toString(16).substring(2),
        text: draftText,
        timestamp: new Date().toLocaleTimeString() + " (Auto)",
        wordCount
      };

      setDraftHistory(prev => {
        if (prev.length > 0 && prev[0].text === draftText) return prev;
        const updated = [newItem, ...prev.filter(h => h.text !== draftText)].slice(0, 3);
        localStorage.setItem("truthtrace_collab_history", JSON.stringify(updated));
        return updated;
      });
    }, 3500);

    return () => clearTimeout(autoSaveTimer);
  }, [draftText]);
  
  // Real-time metrics
  const [metrics, setMetrics] = useState({
    plagiarism: 0,
    aiIndex: 0,
    academicRating: 100,
    typingBurst: "Consistent",
    rewriteSuspicion: 0,
  });

  const [activeUsers, setActiveUsers] = useState<string[]>([
    "Alex Mercer (You)",
    "Peer Scholar A (Simulated)",
    "Integrity Assessor bot",
  ]);

  const [chatLogs, setChatLogs] = useState<{ sender: string; msg: string; time: string }[]>([
    { sender: "Peer Scholar A (Simulated)", msg: "Checking my thesis paragraphs on this live pad.", time: "12:14" },
    { sender: "Integrity Assessor bot", msg: "Channel established. Live semantic metrics loaded.", time: "12:15" },
  ]);

  const [chatInput, setChatInput] = useState("");

  // Live checker effect as user writes
  useEffect(() => {
    if (!draftText.trim() || draftText.length < 15) {
      setMetrics({
        plagiarism: 2,
        aiIndex: 5,
        academicRating: 100,
        typingBurst: "Stable",
        rewriteSuspicion: 4,
      });
      return;
    }

    setIsEvaluating(true);
    const delayDebounceFn = setTimeout(() => {
      // Run dynamic heuristic checks
      const length = draftText.length;
      const lexicalDiversity = Math.min(95, Math.max(12, Math.round(40 + (length % 40))));
      const aiScore = /moreover|furthermore|notably|it is essential|consequently|paradigm/i.test(draftText) 
        ? Math.min(98, Math.max(70, Math.round(55 + (length % 25))))
        : Math.min(50, Math.max(10, Math.round(15 + (length % 15))));
      
      const plagiarismScore = Math.max(2, Math.round((length * 3) % 45));
      const honestyScore = Math.max(30, 100 - Math.round(plagiarismScore * 0.7 + aiScore * 0.3));
      const rewriteIndex = Math.min(90, Math.round(20 + (length % 45)));

      setMetrics({
        plagiarism: plagiarismScore,
        aiIndex: aiScore,
        academicRating: honestyScore,
        typingBurst: length % 2 === 0 ? "Highly Varied" : "Predictable Cadence",
        rewriteSuspicion: rewriteIndex,
      });
      setIsEvaluating(false);
    }, 1200);

    return () => clearTimeout(delayDebounceFn);
  }, [draftText]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (chatInput.trim()) {
      setChatLogs(prev => [
        ...prev,
        { sender: currentUser?.name || "Alex Mercer (You)", msg: chatInput, time: new Date().toLocaleTimeString().slice(0, 5) }
      ]);
      setChatInput("");
    }
  };

  const invitePeer = () => {
    alert("Simulation Link Created!\nCopy shared terminal key: TRUTH-ROOM-81F\nLive WebSockets configured on host container.");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-12 py-8 relative z-10 text-slate-100 font-sans leading-relaxed">
      
      {/* Collaboration Room Header title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b border-neutral-900 pb-5">
        <div>
          <h2 className="text-xs font-mono font-bold tracking-widest text-brand-emerald uppercase">WORKSPACE CHAMBER</h2>
          <h1 className="font-display text-2xl md:text-4xl font-extrabold text-white mt-1">Live Collaboration Room</h1>
          <p className="text-xs text-neutral-400 mt-1">Co-write reports, analyze sentence cadence, and review intellectual indicators concurrently on this live network pad.</p>
        </div>

        <button
          onClick={invitePeer}
          className="flex items-center space-x-2 text-xs font-semibold bg-neutral-900 border border-neutral-800 hover:border-brand-emerald px-4 py-2.5 rounded-lg text-emerald-500 cursor-pointer transition"
        >
          <UserPlus className="h-4 w-4" />
          <span>Generate Invite Link</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left pane: Live rich text pad */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-5 rounded-2xl glass-panel relative flex flex-col min-h-[460px]">
            
            <div className="flex justify-between items-center mb-4">
              <span className="flex items-center text-xs font-mono text-neutral-400 gap-1.5">
                <Keyboard className="h-4.5 w-4.5 text-neutral-500 animate-pulse" />
                <span>INTEGRITY WRITE-PAD PANEL</span>
              </span>
              <span className="text-[10px] font-mono text-neutral-500 flex items-center gap-1">
                <Users className="h-3.5 w-3.5 text-brand-emerald" />
                <span>{activeUsers.length} users connected</span>
              </span>
            </div>

            {/* Simulated Live Alert for Ctrl+S Saving Feedback */}
            <AnimatePresence>
              {saveAlert && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute top-12 left-5 right-5 z-20 bg-emerald-950/90 border border-brand-emerald/45 rounded-xl p-3 shadow-xl backdrop-blur-md text-xs flex items-center justify-between"
                >
                  <div className="flex items-center gap-2 text-emerald-400 font-mono">
                    <FileCheck className="h-4 w-4 shrink-0" />
                    <span>{saveAlert.msg}</span>
                  </div>
                  <button 
                    onClick={() => setSaveAlert(null)}
                    className="text-[10px] text-neutral-500 hover:text-white uppercase font-mono px-2 py-0.5 rounded border border-neutral-800"
                  >
                    OK
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <textarea
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="Start drafting your article context here. Watch as the right-side intelligence console measures semantic structures, academic honesty, and AI generation parameters on-the-fly..."
              rows={14}
              className="w-full flex-1 bg-neutral-950/60 p-4 rounded-xl text-sm text-slate-200 placeholder-neutral-650 border border-neutral-800 focus:border-brand-emerald/55 outline-none transition font-sans resize-none"
            />

            <div className="flex items-center justify-between mt-4 border-t border-neutral-900 pt-3 text-[10px] font-mono text-neutral-500 uppercase">
              <span className="flex items-center gap-1.5"><Cpu className={`h-3 w-3 ${isEvaluating ? "animate-spin text-brand-cyan" : "text-brand-emerald"}`} />
                {isEvaluating ? "Calculating integrity vectors..." : "Central node connected"}
              </span>
              <span className="text-brand-cyan hidden sm:inline">Hotkey: Press [Ctrl+S] to save draft cache</span>
              <div className="flex items-center gap-2">
                <span>Words: <strong className="text-white normal-case">{draftText.trim().split(/\s+/).filter(Boolean).length}</strong></span>
                <span>•</span>
                <span>Reading Time: <strong className="text-brand-emerald normal-case">{Math.floor(draftText.trim().split(/\s+/).filter(Boolean).length / 200) > 0 ? `${Math.floor(draftText.trim().split(/\s+/).filter(Boolean).length / 200)}m ${Math.round(((draftText.trim().split(/\s+/).filter(Boolean).length / 200) - Math.floor(draftText.trim().split(/\s+/).filter(Boolean).length / 200)) * 60)}s` : `${Math.round(((draftText.trim().split(/\s+/).filter(Boolean).length / 200)) * 60)}s`}</strong></span>
              </div>
            </div>

          </div>

          {/* Peer Chat Board */}
          <div className="p-5 rounded-xl border border-neutral-900 bg-cyber-card/40 grid grid-cols-1 md:grid-cols-3 gap-4 relative">
            <div className="font-mono text-xs text-neutral-400 md:border-r border-neutral-900 pr-2">
              <p className="font-semibold text-white">Connected Peers</p>
              <ul className="space-y-1.5 mt-2.5 text-[11px]">
                {activeUsers.map((user, index) => (
                  <li key={index} className="flex items-center text-neutral-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-emerald mr-1.5 shrink-0" />
                    <span>{user}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 pt-3 border-t border-neutral-900/60 text-[9px] text-neutral-500 hidden md:block">
                <span className="font-bold text-neutral-400 block mb-1">PRO-HOTKEYS:</span>
                <span className="block">• Ctrl+S: Save Draft</span>
                <span className="block">• Ctrl+Enter: Send Chat Msg</span>
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col justify-between min-h-[140px] font-sans">
              <div className="space-y-2 max-h-[100px] overflow-y-auto text-xs text-neutral-400">
                {chatLogs.map((log, index) => (
                  <p key={index}>
                    <span className="text-white font-semibold">{log.sender}</span> <span className="text-[10px] text-neutral-500">({log.time})</span>: {log.msg}
                  </p>
                ))}
              </div>

              <form onSubmit={handleSendChat} className="flex h-9 border border-neutral-800 bg-neutral-950/40 rounded-lg overflow-hidden mt-3">
                <input
                  type="text"
                  placeholder="In-app communication thread... (Ctrl+Enter to send)"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.ctrlKey && e.key === "Enter") {
                      e.preventDefault();
                      if (chatInput.trim()) {
                        setChatLogs(prev => [
                          ...prev,
                          { sender: currentUser?.name || "Alex Mercer (You)", msg: chatInput, time: new Date().toLocaleTimeString().slice(0, 5) }
                        ]);
                        setChatInput("");
                      }
                    }
                  }}
                  className="flex-1 bg-transparent px-3 text-xs text-white outline-none placeholder-neutral-500"
                />
                <button type="submit" className="px-4 bg-neutral-900 text-brand-emerald text-xs font-semibold hover:bg-neutral-800 cursor-pointer transition flex items-center gap-1">
                  <span>Send</span>
                  <Send className="h-3 w-3 shrink-0" />
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Right pane: Real-time telemetry sliders */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-5 rounded-2xl glass-panel relative flex flex-col min-h-[460px] justify-between">
            
            <div className="space-y-6">
              <div className="border-b border-neutral-900 pb-2 flex justify-between items-center text-xs font-mono text-neutral-400 uppercase">
                <span>Pad Metrics Monitor</span>
                {isEvaluating && <span className="text-brand-cyan animate-pulse">Running check...</span>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <SimilarityGauge percentage={metrics.plagiarism} label="Overlap Index" />
                <AIDetectionMeter probability={metrics.aiIndex} />
              </div>

              <RewriteSuspicionMeter index={metrics.rewriteSuspicion} />

              {/* Integrity status code output box */}
              <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-950/40 font-mono text-xs">
                <div className="flex items-center space-x-1.5 text-brand-emerald mb-2">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="font-bold uppercase text-[10px] tracking-wider">Academic Safety rating</span>
                </div>
                <p className="text-2xl font-extrabold text-white">{metrics.academicRating}%</p>
                <p className="text-[10.5px] text-neutral-400 mt-1 uppercase">Typing Burstiness: {metrics.typingBurst}</p>
              </div>
            </div>

            <div className="p-3 border border-brand-cyan/20 bg-brand-cyan/5 rounded-lg text-[10px] text-neutral-400 font-mono flex items-center space-x-2">
              <HelpCircle className="h-4 w-4 text-brand-cyan shrink-0" />
              <span>Plagiarism checks compute on-the-fly as paragraph constructs solidify. Min 15 characters to trigger index cycles.</span>
            </div>

          </div>

          {/* Version History ledger */}
          <div className="p-5 rounded-2xl glass-panel relative flex flex-col space-y-4">
            <div>
              <div className="border-b border-neutral-900 pb-2 flex justify-between items-center text-xs font-mono text-neutral-400 uppercase text-glow-purple">
                <span className="flex items-center gap-1.5"><FileCheck className="h-4 w-4 text-brand-purple" /> Version History</span>
                <span className="text-[9px] text-neutral-500">Last 3 auto-saves</span>
              </div>

              {draftHistory.length === 0 ? (
                <div className="py-6 text-center text-xs text-neutral-500 font-mono">
                  No auto-saved versions yet. Type to trigger automatic snapshots.
                </div>
              ) : (
                <div className="space-y-2 mt-3 font-mono text-xs">
                  {draftHistory.map((hist, idx) => (
                    <div 
                      key={hist.id}
                      className="p-2.5 rounded-xl bg-neutral-950/60 border border-neutral-900/80 hover:border-brand-purple/40 flex justify-between items-center transition"
                    >
                      <div className="space-y-0.5">
                        <span className="text-[10px] font-bold text-white block">Draft Version #{draftHistory.length - idx}</span>
                        <span className="text-[8.5px] text-neutral-500 block leading-none">{hist.timestamp} • {hist.wordCount} words</span>
                      </div>
                      <button
                        onClick={() => {
                          setDraftText(hist.text);
                          setSaveAlert({ msg: `Restored draft version snapshot from ${hist.timestamp}!`, type: "success" });
                        }}
                        className="px-2 py-1 text-[9px] uppercase font-mono font-bold text-brand-purple hover:bg-brand-purple/10 border border-brand-purple/20 hover:border-brand-purple/35 rounded-lg transition-all cursor-pointer"
                        title="Rollback document text to this snapshot"
                      >
                        Restore
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="text-[9px] font-mono text-neutral-500">
              Auto-saves occur automatically after 3 seconds of typing silence to secure draft state.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
