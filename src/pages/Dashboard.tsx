import React, { useState, useRef } from "react";
import { User, ScanReport } from "../types";
import { SimilarityGauge, AIDetectionMeter, ScanHeatmap, RewriteSuspicionMeter } from "../components/CustomCharts";
import { 
  FileText, UploadCloud, Play, AlertTriangle, ShieldCheck, 
  Trash2, ExternalLink, Calendar, Layers, ShieldAlert, BadgeInfo,
  Activity, ArrowUpRight, CheckCircle, Search, HelpCircle, FileDigit
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface DashboardProps {
  currentUser: User | null;
  scansList: ScanReport[];
  isScanning: boolean;
  onScanText: (title: string, content: string) => Promise<any>;
  onDeleteScan: (id: string) => Promise<void>;
  onSelectScan: (scan: ScanReport) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { y: 15, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

export default function Dashboard({
  currentUser,
  scansList,
  isScanning,
  onScanText,
  onDeleteScan,
  onSelectScan,
}: DashboardProps) {
  const [inputText, setInputText] = useState("");
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [errorString, setErrorString] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Compute stats on active user scans
  const totalScans = scansList.length;
  const avgPlagiarism = totalScans > 0 
    ? Math.round(scansList.reduce((acc, s) => acc + s.overallSimilarityScore, 0) / totalScans)
    : 0;
  const avgAIProbability = totalScans > 0
    ? Math.round(scansList.reduce((acc, s) => acc + s.aiGeneratedProbability, 0) / totalScans)
    : 0;
  const avgHonesty = totalScans > 0
    ? Math.round(scansList.reduce((acc, s) => acc + s.academicHonestyScore, 0) / totalScans)
    : 100;

  // File upload processing helpers
  const processSimulatedFile = (file: File) => {
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      setErrorString("Payload file limit exceeded. Keep uploads under 8MB.");
      return;
    }

    setFileName(file.name);
    setErrorString("");
    setInputText("");

    const fileExtension = file.name.split(".").pop()?.toLowerCase();
    const reader = new FileReader();

    const cleanExtractedText = (text: string) => {
      // Strip Private Use Area (PUA) characters (which are rendered as boxes in fonts)
      let cleaned = text.replace(/[\uE000-\uF8FF]/g, "");
      // Strip standard control characters except newlines/tabs
      cleaned = cleaned.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, "");
      // Normalize double spaces
      return cleaned.replace(/[ \t]+/g, " ").trim();
    };

    if (fileExtension === "docx" || fileExtension === "doc") {
      reader.onload = (e) => {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        if (arrayBuffer) {
          const mammoth = (window as any).mammoth;
          if (mammoth) {
            mammoth.extractRawText({ arrayBuffer: arrayBuffer })
              .then((result: any) => {
                setInputText(cleanExtractedText(result.value || ""));
              })
              .catch((err: any) => {
                setErrorString("Failed to extract text from Word document: " + err.message);
              });
          } else {
            setErrorString("Mammoth document parser library is not loaded.");
          }
        }
      };
      reader.readAsArrayBuffer(file);
    } else if (fileExtension === "pdf") {
      reader.onload = (e) => {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        if (arrayBuffer) {
          const pdfjsLib = (window as any).pdfjsLib;
          if (pdfjsLib) {
            pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
            
            // Set up document configuration with CMap and Standard Font Data URLs to map font glyphs to Unicode correctly
            const loadingTask = pdfjsLib.getDocument({
              data: new Uint8Array(arrayBuffer),
              cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/",
              cMapPacked: true,
              standardFontDataUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/standard_fonts/",
            });

            loadingTask.promise.then(async (pdf: any) => {
              let fullText = "";
              for (let i = 1; i <= pdf.numPages; i++) {
                const page = await pdf.getPage(i);
                const textContent = await page.getTextContent();
                // Filter out non-string items or metadata mark items
                const pageText = textContent.items
                  .filter((item: any) => item && typeof item.str === "string")
                  .map((item: any) => item.str)
                  .join(" ");
                fullText += pageText + "\n";
              }
              setInputText(cleanExtractedText(fullText));
            }).catch((err: any) => {
              setErrorString("Failed to extract text from PDF file: " + err.message);
            });
          } else {
            setErrorString("PDF.js document parser library is not loaded.");
          }
        }
      };
      reader.readAsArrayBuffer(file);
    } else {
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (text) {
          setInputText(text);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  };

  const handleDragLeave = () => {
    setDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processSimulatedFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processSimulatedFile(files[0]);
    }
  };

  const triggerScan = async () => {
    if (!inputText.trim() || inputText.trim().length < 20) {
      setErrorString("Prose content is too brief. Please enter at least 20 characters to begin scanning.");
      return;
    }

    setErrorString("");
    try {
      await onScanText(fileName || "Unlabeled_Text_Doc.txt", inputText);
      // Clean up text boxes
      setInputText("");
      setFileName("");
    } catch (err: any) {
      setErrorString(err.message || "Failed to finalize scanning. Please try again.");
    }
  };

  const getUrgencyBadge = (score: number) => {
    if (score < 20) return "bg-emerald-950/40 text-brand-emerald border-brand-emerald/30";
    if (score < 55) return "bg-cyan-950/40 text-brand-cyan border-brand-cyan/20";
    if (score < 75) return "bg-amber-950/40 text-amber-500 border-amber-500/20";
    return "bg-rose-950/40 text-brand-rose border-brand-rose/25 animate-pulse";
  };

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-12 py-8 relative z-10 leading-relaxed font-sans">
      
      {/* Upper Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        
        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group">
          <div className="absolute top-2 right-2 p-1.5 bg-neutral-900 border border-neutral-800 rounded-md">
            <Activity className="h-4 w-4 text-brand-cyan" />
          </div>
          <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Workspace Scans</p>
          <p className="text-3xl font-extrabold font-display text-white mt-2">{totalScans}</p>
          <p className="text-xs text-neutral-500 mt-1">Processed reports</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group">
          <div className="absolute top-2 right-2 p-1.5 bg-neutral-900 border border-neutral-800 rounded-md">
            <AlertTriangle className="h-4 w-4 text-brand-rose" />
          </div>
          <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Average Overlap</p>
          <p className="text-3xl font-extrabold font-display mt-2" style={{ color: avgPlagiarism > 55 ? "#f43f5e" : "#06b6d4" }}>
            {avgPlagiarism}%
          </p>
          <p className="text-xs text-neutral-500 mt-1">Plagiarized matched density</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group">
          <div className="absolute top-2 right-2 p-1.5 bg-neutral-900 border border-neutral-800 rounded-md">
            <Layers className="h-4 w-4 text-brand-purple" />
          </div>
          <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">AI Integrity Rate</p>
          <p className="text-3xl font-extrabold font-display mt-2 text-brand-purple">
            {avgAIProbability}%
          </p>
          <p className="text-xs text-neutral-500 mt-1">AI synthesis footprint</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group">
          <div className="absolute top-2 right-2 p-1.5 bg-neutral-900 border border-neutral-800 rounded-md">
            <ShieldCheck className="h-4 w-4 text-brand-emerald" />
          </div>
          <p className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Academic Honesty rating</p>
          <p className="text-3xl font-extrabold font-display mt-2 text-brand-emerald">
            {avgHonesty}%
          </p>
          <p className="text-xs text-neutral-500 mt-1">Composite safety factor</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Create and run scans */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="p-6 rounded-2xl glass-panel border-neutral-800 relative">
            
            {/* Header info */}
            <div className="mb-6">
              <h2 className="text-base font-bold font-display text-white">Cryptic Alignment scanner</h2>
              <p className="text-xs text-neutral-400 mt-1">Initiate a deep analysis scanning sequence using our server-side neural cognitive validator.</p>
            </div>

            {/* Simulated Drag & Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition duration-300 relative ${
                dragging 
                  ? "border-brand-cyan bg-cyan-950/10 shadow-[0_0_15px_rgba(6,182,212,0.15)]" 
                  : "border-neutral-800 bg-neutral-950/30 hover:border-brand-cyan/40"
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept=".txt,.doc,.docx,.pdf,.md"
                className="hidden"
              />

              <div className="flex flex-col items-center justify-center space-y-2">
                <div className="h-12 w-12 rounded-lg bg-neutral-900 flex items-center justify-center border border-neutral-800 text-neutral-400">
                  <UploadCloud className="h-6 w-6 stroke-1 group-hover:text-brand-cyan" />
                </div>
                <div>
                  <p className="text-xs text-slate-200">
                    <span className="font-semibold text-brand-cyan">Drag file here</span> or click to upload
                  </p>
                  <p className="text-[10px] text-neutral-500 mt-1 uppercase">Supports TXT, DOCX, DOC, PDF, MD (Max 8MB)</p>
                </div>
              </div>

              {/* Uploaded File status */}
              {fileName && (
                <div className="absolute inset-0 bg-cyber-card/95 rounded-xl border border-brand-cyan/30 flex items-center justify-between px-5">
                  <div className="flex items-center space-x-2.5 text-left">
                    <div className="p-2 bg-cyan-950 rounded border border-brand-cyan/25 text-brand-cyan">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="text-xs">
                      <p className="font-semibold text-white truncate max-w-[200px]">{fileName}</p>
                      <p className="text-[10px] text-neutral-500">File attached successfully</p>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setFileName(""); setInputText(""); }}
                    className="p-1 px-2.5 rounded text-[10px] font-mono border border-brand-rose/25 text-brand-rose hover:bg-brand-rose/10 transition"
                  >
                    ABSORB FILE
                  </button>
                </div>
              )}
            </div>

            {/* Fallback Paste block */}
            <div className="mt-5 space-y-2">
              <label className="text-[10px] font-mono text-neutral-400 uppercase">Or, paste raw intellectual prose directly:</label>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Manually feed sentences into the system. Valid scans require more than 20 characters..."
                rows={6}
                className="w-full bg-neutral-950/60 p-4 rounded-xl text-xs text-slate-300 placeholder-neutral-600 border border-neutral-800 focus:border-brand-purple/50 outline-none transition duration-200 font-mono resize-none"
              />
            </div>

            {/* Error alerts */}
            {errorString && (
              <div className="mt-4 p-3 bg-rose-950/30 rounded-lg border border-brand-rose/30 text-[11px] text-brand-rose font-mono flex items-center space-x-1.5">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>{errorString}</span>
              </div>
            )}

            {/* Initiate actions */}
            <div className="flex justify-between items-center mt-5">
              <div className="flex items-center space-x-1 text-[10px] text-neutral-400 font-mono">
                <BadgeInfo className="h-3.5 w-3.5 text-neutral-500" />
                <span>Current Plan Limit: {currentUser?.plan === "Free" ? "5 scans remaining" : "Unlimited scans enabled"}</span>
              </div>

              <button
                onClick={triggerScan}
                disabled={isScanning || inputText.trim().length < 20}
                className={`flex items-center space-x-2 px-6 py-2.5 text-xs font-bold tracking-widest uppercase rounded-lg transition-all duration-300 ${
                  isScanning || inputText.trim().length < 20
                    ? "bg-neutral-900 border border-neutral-800 text-neutral-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-brand-cyan to-brand-purple text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:scale-[1.02] cursor-pointer"
                }`}
              >
                {isScanning ? (
                  <>
                    <Activity className="h-4 w-4 animate-spin text-brand-cyan" />
                    <span>TRACING SEMANTICS...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>RUN INTEGRITY SCAN</span>
                  </>
                )}
              </button>
            </div>

          </div>

          {/* Quick FAQ / Scanner tips info */}
          <div className="p-4 rounded-xl border border-neutral-900 bg-neutral-950/10 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-neutral-400">
            <div>
              <p className="font-semibold text-neutral-300">How do we compare?</p>
              <p className="mt-1">Traditional detectors flag simple keyword matches. Our algorithm runs localized sentence layout indexes to extract parahrasing chains.</p>
            </div>
            <div>
              <p className="font-semibold text-neutral-300">Google Workspace Sync</p>
              <p className="mt-1">TruthTrace features a fully responsive native editor format, supporting external export structures seamlessly.</p>
            </div>
          </div>

        </div>

        {/* Right column: Recent scans list table */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-5 rounded-2xl glass-panel border-neutral-800 flex flex-col min-h-[400px]">
            
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center space-x-1.5">
                <Activity className="h-4.5 w-4.5 text-brand-cyan" />
                <h3 className="text-sm font-bold font-display text-white">Your Historical Scan Log</h3>
              </div>
              <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{scansList.length} total</span>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex-1 overflow-y-auto space-y-3 max-h-[450px] pr-1"
            >
              {scansList.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-60 py-12">
                  <FileDigit className="h-10 w-10 text-neutral-700 animate-pulse mb-3" />
                  <p className="text-xs font-semibold text-neutral-400">Historical database empty</p>
                  <p className="text-[10.5px] text-neutral-500 max-w-xs mt-1">Initiate a cognitive trace scanner above to start generating documentation logs.</p>
                </div>
              ) : (
                scansList.map((scan) => (
                  <motion.div
                    key={scan.id}
                    id={`scan-row-${scan.id}`}
                    variants={itemVariants}
                    onClick={() => onSelectScan(scan)}
                    className="p-3.5 rounded-xl border border-neutral-900 hover:border-brand-cyan/25 hover:bg-neutral-950/45 cursor-pointer flex justify-between items-center transition duration-200 group relative"
                  >
                    <div className="space-y-1 truncate max-w-[70%]">
                      <div className="flex items-center space-x-2">
                        <FileText className="h-3.5 w-3.5 text-neutral-400 group-hover:text-brand-cyan transition shrink-0" />
                        <h4 className="text-xs font-semibold text-white truncate">{scan.title}</h4>
                      </div>
                      <div className="flex items-center space-x-2 text-[10px] text-neutral-500 font-mono">
                        <span className="flex items-center"><Calendar className="h-3 w-3 mr-0.5 shrink-0" />{new Date(scan.timestamp).toLocaleDateString()}</span>
                        <span>•</span>
                        <span>{scan.content.split(/\s+/).length} words</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0">
                      
                      {/* Metric summary badges */}
                      <div className="text-right">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getUrgencyBadge(scan.overallSimilarityScore)}`}>
                          Match: {scan.overallSimilarityScore}%
                        </span>
                        <div className="text-[9px] text-neutral-500 font-mono mt-0.5">AI: {scan.aiGeneratedProbability}%</div>
                      </div>

                      {/* Delete buttons */}
                      <button
                        title="Delete record"
                        onClick={async (e) => {
                          e.stopPropagation();
                          if (confirm("Verify complete removal of this document ledger from system logs?")) {
                            await onDeleteScan(scan.id);
                          }
                        }}
                        className="p-1 px-1.5 border border-transparent rounded hover:border-brand-rose/25 text-neutral-600 hover:text-brand-rose cursor-pointer transition shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>

                    </div>
                  </motion.div>
                ))
              )}
            </motion.div>

          </div>
        </div>

      </div>

    </div>
  );
}
