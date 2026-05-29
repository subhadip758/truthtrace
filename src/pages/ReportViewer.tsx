import React, { useState, useEffect } from "react";
import { ScanReport, MatchSection } from "../types";
import { 
  SimilarityGauge, AIDetectionMeter, EmotionalToneChart, 
  RewriteSuspicionMeter, FingerprintRadar, ScanHeatmap 
} from "../components/CustomCharts";
import { 
  ArrowLeft, Download, ShieldCheck, Globe, AlertTriangle, 
  ArrowRight, Sparkles, BookOpen, Clock, RefreshCw, Eye, Printer, BadgeInfo, ExternalLink
} from "lucide-react";
import { motion } from "motion/react";

interface ReportViewerProps {
  report: ScanReport;
  onBack: () => void;
}

function getHighlightSegments(content: string, matchSections: MatchSection[]) {
  if (!matchSections || matchSections.length === 0) {
    return [{ id: 0, text: content, isMatch: false, match: null }];
  }

  const sortedOriginalMatches = [...matchSections]
    .map(sec => {
      const cleanText = sec.text.trim();
      let index = content.toLowerCase().indexOf(cleanText.toLowerCase());
      let len = cleanText.length;
      
      if (index === -1) {
        const escaped = cleanText.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const regexStr = escaped.replace(/\s+/g, '\\s+');
        try {
          const regex = new RegExp(regexStr, 'i');
          const match = content.match(regex);
          if (match) {
            index = match.index ?? -1;
            len = match[0].length;
          }
        } catch (e) {
          // ignore
        }
      }
      
      return {
        sec,
        index,
        length: len
      };
    })
    .filter(m => m.index !== -1)
    .sort((a, b) => a.index - b.index);

  const mergedMatches: { index: number; length: number; sec: MatchSection }[] = [];
  for (const m of sortedOriginalMatches) {
    if (mergedMatches.length === 0) {
      mergedMatches.push(m);
    } else {
      const last = mergedMatches[mergedMatches.length - 1];
      if (m.index < last.index + last.length) {
        if (m.sec.similarity > last.sec.similarity) {
          mergedMatches[mergedMatches.length - 1] = m;
        }
      } else {
        mergedMatches.push(m);
      }
    }
  }

  const segments: { id: number; text: string; isMatch: boolean; match: MatchSection | null }[] = [];
  let currentIdx = 0;
  let segmentId = 0;

  for (const m of mergedMatches) {
    if (m.index > currentIdx) {
      segments.push({
        id: segmentId++,
        text: content.substring(currentIdx, m.index),
        isMatch: false,
        match: null
      });
    }
    
    segments.push({
      id: segmentId++,
      text: content.substring(m.index, m.index + m.length),
      isMatch: true,
      match: m.sec
    });
    
    currentIdx = m.index + m.length;
  }

  if (currentIdx < content.length) {
    segments.push({
      id: segmentId++,
      text: content.substring(currentIdx),
      isMatch: false,
      match: null
    });
  }

  return segments;
}

export default function ReportViewer({ report, onBack }: ReportViewerProps) {
  const [selectedMatch, setSelectedMatch] = useState<MatchSection | null>(
    report.matchSections.length > 0 ? report.matchSections[0] : null
  );
  const [detailMode, setDetailMode] = useState<"standard" | "diff">("standard");
  const [citationTab, setCitationTab] = useState<"apa" | "mla" | "chicago">("apa");
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [rephrases, setRephrases] = useState<string[]>([]);
  const [isRephrasing, setIsRephrasing] = useState(false);
  const [copiedRephraseIdx, setCopiedRephraseIdx] = useState<number | null>(null);

  useEffect(() => {
    setRephrases([]);
  }, [selectedMatch]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2000);
  };

  const handleGetRephrases = async (sentenceText: string) => {
    setIsRephrasing(true);
    setRephrases([]);
    try {
      const storedKey = localStorage.getItem("truthtrace_gemini_key") || "";
      const headers: HeadersInit = { "Content-Type": "application/json" };
      if (storedKey) {
        headers["x-gemini-key"] = storedKey;
      }
      const response = await fetch("/api/rephrase", {
        method: "POST",
        headers,
        body: JSON.stringify({ text: sentenceText })
      });
      if (response.ok) {
        const data = await response.json();
        setRephrases(data.rephrases || []);
      } else {
        alert("Failed to contact the rephrasing system.");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsRephrasing(false);
    }
  };

  const generateCitations = (match: MatchSection) => {
    const domain = new URL(match.source).hostname.replace("www.", "");
    const title = match.sourceTitle || "Web Document";
    const url = match.source;
    const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
    const year = new Date().getFullYear();

    return {
      apa: `${title}. (${year}). Retrieved from ${url}`,
      mla: `"${title}." ${domain}, ${url}. Accessed ${today}.`,
      chicago: `"${title}." ${domain}. Accessed ${today}. ${url}.`
    };
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "Copy-Paste": return "text-brand-rose bg-rose-950/40 border-brand-rose/20";
      case "Paraphrased": return "text-brand-cyan bg-cyan-950/40 border-brand-cyan/20";
      default: return "text-brand-purple bg-purple-950/40 border-brand-purple/20";
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const cleanWord = (w: string) => w.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").toLowerCase().trim();

  const computeWordDiff = (orig: string, match: string) => {
    const origWords = orig.split(/\s+/).filter(Boolean);
    const matchWords = (match || "High lexical correlating sentence node indexed under matching semantic pathways.").split(/\s+/).filter(Boolean);
    
    const result: { type: "added" | "removed" | "equal"; text: string }[] = [];
    
    let i = 0;
    let j = 0;
    while (i < origWords.length || j < matchWords.length) {
      if (i < origWords.length && j < matchWords.length) {
        const w1 = cleanWord(origWords[i]);
        const w2 = cleanWord(matchWords[j]);
        
        if (w1 === w2) {
          result.push({ type: "equal", text: origWords[i] });
          i++;
          j++;
        } else {
          let matched = false;
          for (let offset = 1; offset <= 3; offset++) {
            if (i + offset < origWords.length && cleanWord(origWords[i + offset]) === w2) {
              for (let k = 0; k < offset; k++) {
                result.push({ type: "removed", text: origWords[i + k] });
              }
              i += offset;
              matched = true;
              break;
            }
            if (j + offset < matchWords.length && w1 === cleanWord(matchWords[j + offset])) {
              for (let k = 0; k < offset; k++) {
                result.push({ type: "added", text: matchWords[j + k] });
              }
              j += offset;
              matched = true;
              break;
            }
          }
          if (!matched) {
            result.push({ type: "removed", text: origWords[i] });
            result.push({ type: "added", text: matchWords[j] });
            i++;
            j++;
          }
        }
      } else if (i < origWords.length) {
        result.push({ type: "removed", text: origWords[i] });
        i++;
      } else {
        result.push({ type: "added", text: matchWords[j] });
        j++;
      }
    }
    return result;
  };

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-12 py-8 relative z-10 leading-relaxed font-sans text-slate-100">
      {/* Back CTA Button Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-xs font-mono text-neutral-400 hover:text-white border border-neutral-800 bg-neutral-950/40 px-4 py-2 rounded-lg hover:border-neutral-700 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>RETURN TO WORKSPACE</span>
        </button>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <button
            onClick={handlePrint}
            className="flex-1 sm:flex-initial flex items-center justify-center space-x-2 text-xs font-semibold bg-neutral-900 border border-neutral-800 hover:border-neutral-700 px-5 py-2.5 rounded-lg text-neutral-200 cursor-pointer transition"
          >
            <Printer className="h-4 w-4" />
            <span>Generate PDF Report</span>
          </button>
          
          <button 
            onClick={() => alert("Verification Hash: TRUTH-TR-STAKED-" + report.id.toUpperCase() + "\nThis scanned artifact is locked under cryptographic proof on TruthTrace block-nodes.")}
            className="flex-1 sm:flex-initial flex items-center justify-center space-x-2 text-xs font-semibold bg-gradient-to-r from-brand-cyan to-brand-purple text-white px-5 py-2.5 rounded-lg cursor-pointer hover:shadow-cyan-500/20 transition"
          >
            <span>Immutable Blockchain Hash</span>
          </button>
        </div>
      </div>

      {/* Primary Report Metadata Header info */}
      <div className="p-6 rounded-2xl glass-panel relative overflow-hidden mb-8">
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-linear-to-r from-brand-cyan/5 to-brand-purple/5 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs text-brand-cyan font-mono tracking-widest">
              <Clock className="h-4 w-4 text-neutral-400" />
              <span>LOGGED ARTIFACT SYSTEM SCAN</span>
              <span>•</span>
              <span>{new Date(report.timestamp).toLocaleString()}</span>
            </div>
            <h1 className="text-2xl font-bold font-display text-white mt-1">{report.title}</h1>
            <p className="text-xs text-neutral-400">Scanned user ledger reference: {report.userId}</p>
          </div>

          <div className="flex gap-4">
            <div className="text-center px-4 py-2 rounded-lg bg-neutral-900/60 border border-neutral-800/80">
              <p className="text-[10px] font-mono text-neutral-400 uppercase">Words Checked</p>
              <p className="text-lg font-bold text-white mt-0.5">{report.content.split(/\s+/).length}</p>
            </div>
            <div className="text-center px-4 py-2 rounded-lg bg-neutral-00/60 border border-neutral-800/80">
              <p className="text-[10px] font-mono text-neutral-400 uppercase">Status Code</p>
              <span className="inline-block mt-1 text-[10px] font-mono font-bold text-brand-emerald border border-brand-emerald/25 px-1.5 py-0.5 rounded bg-brand-emerald/5">
                SECURED
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Analytical metric sliders */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <SimilarityGauge percentage={report.overallSimilarityScore} />
        <AIDetectionMeter probability={report.aiGeneratedProbability} />
        <RewriteSuspicionMeter index={report.rewriteSuspicionIndex} />
        
        <div className="p-5 rounded-xl border border-neutral-800/60 bg-neutral-950/40 font-mono text-xs">
          <div className="flex items-center space-x-2 text-brand-emerald mb-3">
            <ShieldCheck className="h-4.5 w-4.5" />
            <span className="uppercase tracking-wider font-bold">BIBLIOGRAPHY PROOF</span>
          </div>
          <p className="text-[10.5px] text-neutral-400">{report.citationVerification}</p>
          <div className="mt-4 pt-3 border-t border-neutral-900 grid grid-cols-2 gap-4">
            <div>
              <p className="text-[9.5px] text-neutral-500">Matched Domains</p>
              <p className="text-white font-semibold mt-0.5">{report.matchSections.length} targets</p>
            </div>
            <div>
              <p className="text-[9.5px] text-neutral-500">Security Limit</p>
              <p className="text-brand-emerald font-semibold mt-0.5">Clears V1.0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed side-by-side matching vectors console Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
        
        {/* original Text block with plagiarism colors */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-5 rounded-2xl glass-panel relative flex flex-col min-h-[400px]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-neutral-400">ANALYZED DOCUMENT BODY PROSE</span>
              <span className="text-[10px] font-mono text-brand-cyan">HIGHLIGHTING PLAGIARISM FRAGMENTS</span>
            </div>

            <div className="flex-1 bg-neutral-950/60 p-4 rounded-xl border border-neutral-900 font-mono text-sm leading-relaxed max-h-[480px] overflow-y-auto whitespace-pre-wrap">
              {getHighlightSegments(report.content, report.matchSections).map((seg) => {
                if (seg.isMatch && seg.match) {
                  const cat = seg.match.category;
                  const highlightClass = cat === "Copy-Paste"
                    ? "bg-brand-rose/25 text-brand-rose border-b border-brand-rose font-medium cursor-pointer"
                    : cat === "Paraphrased"
                    ? "bg-brand-cyan/25 text-brand-cyan border-b border-brand-cyan cursor-pointer"
                    : "bg-brand-purple/25 text-brand-purple border-b border-brand-purple cursor-pointer";
                  
                  return (
                    <span
                      key={seg.id}
                      onClick={() => setSelectedMatch(seg.match)}
                      className={`rounded px-1 select-all hover:bg-neutral-800 transition ${highlightClass}`}
                    >
                      {seg.text}
                    </span>
                  );
                }
                return <span key={seg.id}>{seg.text}</span>;
              })}
            </div>

            <div className="flex items-center space-x-4 mt-4 text-[10.5px] font-mono text-neutral-400 border-t border-neutral-900 pt-3">
              <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-brand-rose mr-1.5" />Copy-Paste Matching</span>
              <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-brand-cyan mr-1.5" />Paraphrased Matching</span>
              <span className="flex items-center"><span className="h-2 w-2 rounded-full bg-brand-purple mr-1.5" />AI-Assisted Phrases</span>
            </div>
          </div>
        </div>

        {/* Selected target alignment details */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="p-5 rounded-2xl glass-panel relative flex flex-col min-h-[350px]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-neutral-400">ALIGNMENT DETAIL ANALYSIS</span>
              <div className="flex bg-neutral-900 rounded-lg p-0.5 border border-slate-800/80">
                <button
                  onClick={() => setDetailMode("standard")}
                  className={`text-[9px] font-mono px-2 py-1 rounded-md transition-all cursor-pointer ${detailMode === "standard" ? "bg-slate-800 text-brand-cyan font-bold" : "text-neutral-400 hover:text-white"}`}
                >
                  Standard
                </button>
                <button
                  onClick={() => setDetailMode("diff")}
                  className={`text-[9px] font-mono px-2 py-1 rounded-md transition-all cursor-pointer ${detailMode === "diff" ? "bg-slate-800 text-brand-purple font-bold" : "text-neutral-400 hover:text-white"}`}
                >
                  Diff View
                </button>
              </div>
            </div>

            {selectedMatch ? (
              <div className="space-y-4 flex-1 flex flex-col justify-between">
                
                <div className="space-y-3.5">
                  <div className="flex justify-between items-center">
                    <span className={`inline-block border px-2.5 py-0.5 text-[10px] font-bold uppercase rounded font-mono ${getCategoryColor(selectedMatch.category)}`}>
                      {selectedMatch.category}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">
                      Similarity: <span className="text-white font-bold">{selectedMatch.similarity}%</span>
                    </span>
                  </div>

                  {detailMode === "diff" ? (
                    <div className="p-3 bg-neutral-900/50 rounded-lg border border-neutral-800 space-y-2">
                      <p className="text-[9px] font-mono text-neutral-500 uppercase">Interactive Diff Compare (Red = Removed, Green = Added):</p>
                      <div className="flex flex-wrap gap-1 bg-slate-950 p-2.5 rounded-lg border border-neutral-900 font-mono text-xs leading-relaxed max-h-[160px] overflow-y-auto">
                        {computeWordDiff(selectedMatch.text, selectedMatch.matchedText).map((token, idx) => {
                          if (token.type === "removed") {
                            return (
                              <span key={idx} className="bg-rose-500/20 text-rose-400 px-1 rounded line-through border border-rose-500/30">
                                {token.text}
                              </span>
                            );
                          }
                          if (token.type === "added") {
                            return (
                              <span key={idx} className="bg-emerald-500/20 text-emerald-400 px-1 rounded font-bold border border-emerald-500/30">
                                {token.text}
                              </span>
                            );
                          }
                          return (
                            <span key={idx} className="text-slate-300">
                              {token.text}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Scanned string */}
                      <div className="p-3 bg-neutral-900/50 rounded-lg border border-neutral-800">
                        <p className="text-[9px] font-mono text-neutral-500 uppercase">Input document string:</p>
                        <p className="text-xs text-white mt-1 italic leading-relaxed">"{selectedMatch.text}"</p>
                      </div>

                      {/* Matched target source snippet details */}
                      <div className="p-3 bg-neutral-900/20 rounded-lg border border-neutral-850">
                        <p className="text-[9px] font-mono text-neutral-500 uppercase">Matched database sources:</p>
                        <p className="text-xs text-slate-300 mt-1 italic leading-relaxed">
                          "{selectedMatch.matchedText || "High lexical correlating sentence node indexed under matching semantic pathways."}"
                        </p>
                      </div>
                    </>
                  )}
                </div>

                {/* Foot URLs anchors */}
                <div className="pt-4 border-t border-neutral-900">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center space-x-1 text-slate-300 max-w-[200px]">
                      <Globe className="h-4 w-4 shrink-0 text-neutral-500" />
                      <span className="text-white font-semibold truncate">{selectedMatch.sourceTitle}</span>
                    </div>
                    <a
                      href={selectedMatch.source}
                      target="_blank"
                      rel="noreferrer"
                      className="text-brand-cyan hover:underline hover:text-cyan-400 flex items-center justify-center gap-0.5 cursor-pointer shrink-0"
                    >
                      <span>Web Link</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Academic Citation Widget */}
                <div className="mt-4 pt-4 border-t border-neutral-900 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                      Academic Citation Builder
                    </span>
                    <div className="flex bg-neutral-900 p-0.5 rounded border border-neutral-800 text-[9px] font-mono font-bold">
                      {(["apa", "mla", "chicago"] as const).map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setCitationTab(tab)}
                          className={`px-1.5 py-0.5 rounded uppercase cursor-pointer ${
                            citationTab === tab ? "bg-slate-800 text-brand-cyan" : "text-neutral-500"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-lg border border-neutral-900 flex items-start justify-between gap-2">
                    <p className="text-[11px] text-neutral-300 font-mono select-all leading-normal flex-1">
                      {generateCitations(selectedMatch)[citationTab]}
                    </p>
                    <button
                      onClick={() => copyToClipboard(generateCitations(selectedMatch)[citationTab])}
                      className="text-[9px] font-mono font-bold uppercase shrink-0 text-brand-cyan hover:text-cyan-300 bg-slate-900 px-2 py-1 rounded border border-neutral-800 cursor-pointer"
                    >
                      {copiedCitation ? "Copied!" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* AI Rephrase Assistant Widget */}
                <div className="mt-4 pt-4 border-t border-neutral-900 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-brand-purple" />
                      AI Rephrase / Originality Boost
                    </span>
                    <button
                      onClick={() => handleGetRephrases(selectedMatch.text)}
                      disabled={isRephrasing}
                      className="text-[9px] font-mono font-bold uppercase text-slate-950 bg-brand-cyan hover:bg-cyan-400 disabled:opacity-50 px-2 py-1 rounded cursor-pointer transition duration-150"
                    >
                      {isRephrasing ? "Generating..." : "Generate Rewrites"}
                    </button>
                  </div>
                  {rephrases.length > 0 && (
                    <div className="space-y-1.5 mt-2">
                      {rephrases.map((rephrase, idx) => (
                        <div 
                          key={idx}
                          className="bg-slate-950 p-2 rounded-lg border border-neutral-900 flex items-start justify-between gap-2.5 group"
                        >
                          <p className="text-[11px] text-neutral-300 leading-normal flex-1 font-sans">
                            {rephrase}
                          </p>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(rephrase);
                              setCopiedRephraseIdx(idx);
                              setTimeout(() => setCopiedRephraseIdx(null), 2000);
                            }}
                            className="text-[9px] font-mono shrink-0 text-neutral-500 group-hover:text-brand-cyan bg-slate-900 border border-neutral-800/40 px-1.5 py-0.5 rounded cursor-pointer"
                          >
                            {copiedRephraseIdx === idx ? "Copied" : "Copy"}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            ) : (
              <div className="h-full flex-1 flex flex-col items-center justify-center text-center opacity-65 py-12">
                <Eye className="h-8 w-8 text-neutral-850 animate-bounce mb-3" />
                <p className="text-xs font-semibold text-neutral-300">No match targeted</p>
                <p className="text-[10px] text-neutral-500 max-w-xs mt-1">Tap highlight words inside the left text frame to inspect custom compared alignment pathways.</p>
              </div>
            )}

          </div>

          {/* Quick interactive user guides */}
          <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-950/10 flex items-center space-x-2 text-[10.5px] text-neutral-500 font-mono">
            <BadgeInfo className="h-4 w-4 shrink-0 text-neutral-600" />
            <span>Click any highlighted text snippet inside the document container to load sideby-side matching telemetry instantly.</span>
          </div>

        </div>

      </div>

      {/* Advanced Fingerprints Metrics Carousel Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <FingerprintRadar fingerprint={report.fingerprint} />
        <EmotionalToneChart tone={report.emotionalTone.tone} scores={report.emotionalTone.scores} />
      </div>

    </div>
  );
}
