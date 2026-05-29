import React, { useState, useEffect } from "react";
import { User, ScanReport } from "./types";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import InteractiveDemo from "./pages/InteractiveDemo";
import Dashboard from "./pages/Dashboard";
import ReportViewer from "./pages/ReportViewer";
import PricingPage from "./pages/PricingPage";
import AuthPages from "./pages/AuthPages";
import AdminPanel from "./pages/AdminPanel";
import CollaborationRoom from "./pages/CollaborationRoom";
import { ShieldCheck, Sparkles, Cpu, Award, AlertTriangle, X, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authToken, setAuthToken] = useState<string>("");
  const [currentTab, setCurrentTab] = useState<string>("landing");
  const [scansList, setScansList] = useState<ScanReport[]>([]);
  const [selectedScan, setSelectedScan] = useState<ScanReport | null>(null);
  const [userApiKey, setUserApiKey] = useState<string>(() => {
    return localStorage.getItem("truthtrace_gemini_key") || "";
  });

  // Toast dynamic notification state
  const [toast, setToast] = useState<{
    id: string;
    title: string;
    score: number;
    aiScore: number;
    report: ScanReport;
  } | null>(null);

  // Modals & triggers
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  // Auto-dismiss toast effect after 12 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 12000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Fetch current user and history on boot
  const fetchSessionAndScans = async (tokenValue: string) => {
    const headers: HeadersInit = {};
    if (tokenValue) {
      headers["Authorization"] = `Bearer ${tokenValue}`;
    }

    try {
      // Get me
      const meRes = await fetch("/api/auth/me", { headers });
      if (meRes.ok) {
        const userObj = await meRes.json();
        setCurrentUser(userObj);
      }

      // Get scans
      const scansRes = await fetch("/api/scans", { headers });
      if (scansRes.ok) {
        const list = await scansRes.json();
        setScansList(list);
      }
    } catch (e) {
      console.error("Failed to query full-stack server state, utilizing mock states:", e);
    }
  };

  // Seed default credential on first render so user does not start facing an empty wall
  useEffect(() => {
    // We log in the demo-user (Alex Mercer) as a welcoming default experience.
    const runDefaultLogin = async () => {
      setAuthToken("demo-user");
      await fetchSessionAndScans("demo-user");
    };

    runDefaultLogin();
  }, []);

  const handleLoginSuccess = (token: string, user: User) => {
    setAuthToken(token);
    setCurrentUser(user);
    fetchSessionAndScans(token);
    // Auto land into dashboard workspace on successful credential mapping
    setCurrentTab("dashboard");
  };

  const handleLogout = () => {
    setAuthToken("");
    setCurrentUser(null);
    setScansList([]);
    setSelectedScan(null);
    setCurrentTab("landing");
  };

  // Profile switcher (allows switching live persona Roles: student, academic, admin)
  const handleSwitchUser = async (role: "student" | "academic" | "admin") => {
    const roleTokens = {
      student: "demo-user",
      academic: "faculty-user",
      admin: "admin-user",
    };
    const targetToken = roleTokens[role];
    setAuthToken(targetToken);
    await fetchSessionAndScans(targetToken);
    
    // Redirect appropriately
    if (role === "admin" || role === "academic") {
      setCurrentTab("admin");
    } else {
      setCurrentTab("dashboard");
    }
  };

  // Launch a real/mock AI scan report
  const handleScanText = async (title: string, content: string) => {
    setIsScanning(true);
    const headers: HeadersInit = { "Content-Type": "application/json" };
    if (authToken) {
      headers["Authorization"] = `Bearer ${authToken}`;
    }
    if (userApiKey) {
      headers["x-gemini-key"] = userApiKey;
    }

    try {
      const response = await fetch("/api/scan", {
        method: "POST",
        headers,
        body: JSON.stringify({ title, content }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Plagiarism scanning network communication error.");
      }

      const newReport: ScanReport = await response.json();
      setScansList((prev) => [newReport, ...prev]);
      
      // Trigger subtle toast notification directly with the similarity scores,
      // keeping the user in the Dashboard page so they can choose to open or remain.
      setToast({
        id: Math.random().toString(16).substring(2),
        title: newReport.title,
        score: newReport.overallSimilarityScore,
        aiScore: newReport.aiGeneratedProbability,
        report: newReport,
      });
    } catch (e: any) {
      console.error(e);
      alert(e.message || "Failed to trigger scan ledger.");
    } finally {
      setIsScanning(false);
    }
  };

  // Delete matching scan report
  const handleDeleteScan = async (id: string) => {
    const headers: HeadersInit = {};
    if (authToken) {
      headers["Authorization"] = `Bearer ${authToken}`;
    }

    try {
      const response = await fetch(`/api/scans/${id}`, {
        method: "DELETE",
        headers,
      });

      if (response.ok) {
        setScansList((prev) => prev.filter((s) => s.id !== id));
        if (selectedScan?.id === id) {
          setSelectedScan(null);
          setCurrentTab("dashboard");
        }
      }
    } catch (e) {
      console.error("Failed to delete record:", e);
    }
  };

  const handleChoosePlan = (plan: string) => {
    if (!currentUser) {
      setAuthModalOpen(true);
      return;
    }

    // Simulate establishing dynamic pricing tiers
    const updatedUser = { ...currentUser, plan: plan as any };
    setCurrentUser(updatedUser);
    alert(`Establish plan coordinate! Congratulations, your account has been successfully upgraded to TruthTrace ${plan} Plan tier.`);
  };

  const handleSelectHistoricalScan = (scan: ScanReport) => {
    setSelectedScan(scan);
    setCurrentTab("report_detail");
  };

  return (
    <div className="relative min-h-screen bg-cyber-dark text-slate-100 flex flex-col justify-between font-sans overflow-x-hidden selection:bg-brand-cyan/30">
      
      {/* Background stars / grid canvas decorations */}
      <div className="fixed inset-0 cyber-grid pointer-events-none opacity-40 z-0" />
      <div className="fixed -top-[10%] -left-[10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed top-[20%] right-[10%] w-[20%] h-[20%] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none z-0" />

      {/* Navigation Layer */}
      <Navbar
        currentUser={currentUser}
        currentTab={currentTab === "report_detail" ? "dashboard" : currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          if (tab !== "report_detail") {
            setSelectedScan(null);
          }
        }}
        onLogout={handleLogout}
        onSwitchUser={handleSwitchUser}
        openAuthModal={() => setAuthModalOpen(true)}
        userApiKey={userApiKey}
        setUserApiKey={(key) => {
          setUserApiKey(key);
          if (key) {
            localStorage.setItem("truthtrace_gemini_key", key);
          } else {
            localStorage.removeItem("truthtrace_gemini_key");
          }
        }}
      />

      {/* Main Page Core Content Container */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {currentTab === "landing" && (
              <LandingPage
                onStartScanning={() => {
                  if (currentUser) {
                    setCurrentTab("dashboard");
                  } else {
                    setAuthModalOpen(true);
                  }
                }}
                onOpenAuth={() => setAuthModalOpen(true)}
                setCurrentTab={setCurrentTab}
              />
            )}

            {currentTab === "demo" && (
              <InteractiveDemo />
            )}

            {currentTab === "dashboard" && (
              <Dashboard
                currentUser={currentUser}
                scansList={scansList}
                isScanning={isScanning}
                onScanText={handleScanText}
                onDeleteScan={handleDeleteScan}
                onSelectScan={handleSelectHistoricalScan}
              />
            )}

            {currentTab === "report_detail" && selectedScan && (
              <ReportViewer
                report={selectedScan}
                onBack={() => {
                  setSelectedScan(null);
                  setCurrentTab("dashboard");
                }}
              />
            )}

            {currentTab === "pricing" && (
              <PricingPage
                onChoosePlan={handleChoosePlan}
                activePlan={currentUser?.plan || "Free"}
              />
            )}

            {currentTab === "collab" && (
              <CollaborationRoom
                currentUser={currentUser}
              />
            )}

            {currentTab === "admin" && (
              <AdminPanel
                currentUser={currentUser}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Layer */}
      <Footer />

      {/* Authentication views Modal layer */}
      <AnimatePresence>
        {authModalOpen && (
          <AuthPages
            onLoginSuccess={handleLoginSuccess}
            onClose={() => setAuthModalOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Subtle floating overlay toast for direct scan result transparency */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-slate-900 border border-slate-700/80 rounded-2xl p-4 shadow-[0_12px_45px_#020617] overflow-hidden"
            onMouseEnter={() => {}} // Keep open on hover can be extended if desired
          >
            {/* Urgency light Indicator strip */}
            <div className={`absolute top-0 left-0 right-0 h-1 ${
              toast.score > 55 ? "bg-rose-500" : toast.score > 20 ? "bg-cyan-500" : "bg-emerald-500"
            }`} />

            <div className="flex items-start gap-3 mt-1.5">
              <div className={`p-2 rounded-lg shrink-0 ${
                toast.score > 55 ? "bg-rose-500/10 text-rose-400" : "bg-cyan-500/10 text-cyan-400"
              }`}>
                {toast.score > 55 ? (
                  <AlertTriangle className="h-5 w-5" />
                ) : (
                  <ShieldCheck className="h-5 w-5 text-brand-cyan" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                    Scan Analysis Complete
                  </span>
                  <button 
                    onClick={() => setToast(null)}
                    className="p-1 hover:bg-slate-800 rounded text-slate-500 hover:text-white transition"
                    title="Dismiss"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="text-xs font-bold text-white truncate max-w-[210px] mt-1" title={toast.title}>
                  {toast.title}
                </p>

                {/* Score meters displayed directly */}
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <div className="bg-slate-950 p-2 rounded-lg border border-neutral-900">
                    <span className="block text-[8px] font-mono font-bold text-neutral-500 uppercase tracking-tight">Overlap Match</span>
                    <span className={`text-sm font-black ${
                      toast.score > 55 ? "text-rose-500 text-glow-rose" : "text-brand-cyan text-glow-cyan"
                    }`}>{toast.score}%</span>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-neutral-900">
                    <span className="block text-[8px] font-mono font-bold text-neutral-500 uppercase tracking-tight">AI Generated</span>
                    <span className="text-sm font-black text-brand-purple text-glow-purple">{toast.aiScore}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 mt-4 pt-2.5 border-t border-neutral-900">
                  <span className="text-[9px] font-mono text-neutral-500">Auto-dismisses soon</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setToast(null)}
                      className="text-[10px] uppercase font-mono font-bold text-neutral-400 hover:text-white px-2.5 py-1.5 hover:bg-slate-800/65 rounded transition"
                    >
                      Dismiss
                    </button>
                    <button
                      onClick={() => {
                        setSelectedScan(toast.report);
                        setCurrentTab("report_detail");
                        setToast(null);
                      }}
                      className="text-[10px] uppercase font-mono font-bold text-slate-950 bg-white hover:bg-cyan-50 px-3 py-1.5 rounded-lg flex items-center gap-1 transition"
                    >
                      <span>Open Report</span>
                      <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
