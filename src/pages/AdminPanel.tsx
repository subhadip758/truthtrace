import React, { useState, useEffect } from "react";
import { User, AdminStats } from "../types";
import { HistoricTrendsChart } from "../components/CustomCharts";
import { 
  ShieldAlert, ShieldCheck, Activity, Users, FileDigit, Cpu, 
  Terminal, UserCheck, RefreshCw, AlertCircle, HelpCircle, BadgeCheck, Download 
} from "lucide-react";
import { motion } from "motion/react";

export default function AdminPanel({ currentUser }: { currentUser: User | null }) {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorString, setErrorString] = useState("");

  const fetchStats = async () => {
    setLoading(true);
    setErrorString("");
    try {
      const response = await fetch("/api/admin/stats");
      if (!response.ok) {
        throw new Error("Admin query authorization failed.");
      }
      const data = await response.json();
      setStats(data);
    } catch (err: any) {
      setErrorString(err.message || "Failed to query system stats.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadJSON = () => {
    if (!stats) return;
    const exportPayload = {
      exportedAt: new Date().toISOString(),
      chiefWardenEmail: currentUser?.email || "unknown",
      metrics: {
        totalUsers: stats.totalUsers,
        totalScans: stats.totalScans,
        systemLoadPercentage: stats.systemLoad,
        averagePlagiarismPercentage: stats.averagePlagiarismScore,
      },
      liveTerminalAuditLogs: terminalLogs,
      recentScansFeed: stats.recentScansFeed,
    };
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `truthtrace-admin-logs-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadCSV = () => {
    if (!stats) return;
    const csvHeaders = ["Scan ID", "Document Title", "Registrant Email", "Overlap Similarity (%)", "AI Footprint (%)", "Registered Hash Time"];
    const csvRows = stats.recentScansFeed.map(feed => [
      `"${feed.id}"`,
      `"${feed.title.replace(/"/g, '""')}"`,
      `"${feed.userEmail}"`,
      feed.similarity,
      feed.aiScore,
      `"${new Date(feed.timestamp).toISOString()}"`
    ]);

    const fullCSVString = [
      ["# TRUTHTRACE CHIEF WARDEN EXPORT LEDGER"],
      ["# Generated At", new Date().toISOString()],
      ["# Average Duplicate Overlap Ratio", `${stats.averagePlagiarismScore}%`],
      ["# Global Scans Checked Count", stats.totalScans],
      ["# Active User Registrants", stats.totalUsers],
      [],
      csvHeaders,
      ...csvRows
    ].map(line => line.join(",")).join("\n");

    const blob = new Blob([fullCSVString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `truthtrace-admin-scans-${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    fetchStats();
  }, [currentUser]);

  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "SECURE SHIELD INITIALIZED... STAKED AT 0.0.0.0:3000",
    "GEMINI DEEP REWRITE COGNITIVE VALIDATOR ONLINE (gemini-3.5-flash)",
    "TRACING ETHICAL CODE NODES FOR INBOUND REQUESTS...",
    "DB SYNC: MEMORY CACHE ACTIVE FOR 14 ACTIVE ORBIT AGENTS",
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      const liveLogMsgs = [
        `TRACE: Checked document digest hash for student@truthtrace.edu`,
        `COMPLETED: Semantic alignment trace successfully calculated (Similarity: ${Math.floor(Math.random() * 30)}%)`,
        `WARN: Synonym-swap spin pattern flagged on system proxy IP 172.18.0.4`,
        `GC: Recycled 4 stale vector memory buffers from node pool`,
      ];
      setTerminalLogs(prev => [...prev.slice(-3), liveLogMsgs[Math.floor(Math.random() * liveLogMsgs.length)]]);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const systemAlerts = [
    { title: "Abuse Shield", desc: "Abuse limits normal. Bulk automated scrapers are safely isolated on sandbox IP gates.", type: "safe" },
    { title: "Node Integration", desc: "Vite dev server correctly routing asset requests on sandboxed port 3000 internally.", type: "safe" },
    { title: "Integrity Ledger", desc: "Staking hashes synchronized to digital block record. Node validation: PASS.", type: "status" }
  ];

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 md:px-12 py-12 text-center text-slate-100 font-mono">
        <Activity className="h-8 w-8 text-brand-cyan animate-spin mx-auto mb-4" />
        <p className="text-xs uppercase tracking-widest text-brand-cyan animate-pulse">Establishing Warden Admin clearance channels...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-12 py-6 relative z-10 text-slate-100 font-sans leading-relaxed">
      
      {/* Admin Panel Header title */}
      <div className="mb-8 border-b border-neutral-900 pb-5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-baseline gap-2">
          <div>
            <h2 className="text-xs font-mono font-bold tracking-widest text-brand-purple uppercase">CHIEF WARDEN CONSOLE</h2>
            <h1 className="font-display text-2xl md:text-4xl font-extrabold text-white mt-1">System Integrities & Telemetry</h1>
          </div>
          <span className="text-[10px] uppercase font-mono text-brand-cyan border border-brand-cyan/25 bg-cyan-950/20 px-2 py-0.5 rounded">
            Security Clearance level: {currentUser?.role || "Warden Guest"}
          </span>
        </div>
      </div>

      {stats && (
        <div className="space-y-6">
          
          {/* Floating Actions for Export CSV / JSON */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl border border-neutral-900 bg-cyber-card/70 backdrop-blur-xl">
            <div>
              <p className="text-xs font-bold text-white font-display uppercase tracking-wider flex items-center gap-1.5">
                <span className="flex h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                <span>System Analytics & Logs Exporter</span>
              </p>
              <p className="text-[10.5px] text-neutral-400 mt-0.5 leading-tight">Extract real-time cryptographic node analytics, CPU load performance, and scanned databases instantly.</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadCSV}
                className="px-3.5 py-1.5 hover:bg-neutral-900 border border-neutral-850 hover:border-brand-cyan/45 bg-neutral-950 text-brand-cyan text-[11px] font-mono font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shadow"
                title="Download today's user scanned files as standard spreadsheet CSV format"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CSV</span>
              </button>
              <button
                onClick={handleDownloadJSON}
                className="px-3.5 py-1.5 hover:bg-neutral-900 border border-neutral-850 hover:border-brand-purple/45 bg-neutral-950 text-brand-purple text-[11px] font-mono font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 shadow"
                title="Download comprehensive system statistics logs and parameters as JSON"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download JSON</span>
              </button>
            </div>
          </div>
          
          {/* Main metric panels */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/60">
              <div className="flex justify-between items-center text-neutral-400">
                <span className="text-[10px] font-mono uppercase tracking-widest">Global Users Node</span>
                <Users className="h-4 w-4 text-brand-cyan" />
              </div>
              <p className="text-2xl font-bold font-display text-white mt-1.5">{stats.totalUsers}</p>
              <p className="text-[10px] text-neutral-500 mt-1 uppercase">Active system registrants</p>
            </div>

            <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/60">
              <div className="flex justify-between items-center text-neutral-400">
                <span className="text-[10px] font-mono uppercase tracking-widest">Total Scans Indexed</span>
                <FileDigit className="h-4 w-4 text-brand-purple" />
              </div>
              <p className="text-2xl font-bold font-display text-white mt-1.5">{stats.totalScans}</p>
              <p className="text-[10px] text-neutral-500 mt-1">Immutable document hashes</p>
            </div>

            <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/60">
              <div className="flex justify-between items-center text-neutral-400">
                <span className="text-[10px] font-mono uppercase tracking-widest">Current System Load</span>
                <Cpu className="h-4 w-4 text-brand-emerald" />
              </div>
              <p className="text-2xl font-bold font-display text-white mt-1.5">{stats.systemLoad}</p>
              <p className="text-[10px] text-neutral-500 mt-1 uppercase">CPU memory normal</p>
            </div>

            <div className="p-4 rounded-xl border border-neutral-900 bg-cyber-card/60">
              <div className="flex justify-between items-center text-neutral-400">
                <span className="text-[10px] font-mono uppercase tracking-widest">Average Plagiarism Match</span>
                <ShieldAlert className="h-4 w-4 text-brand-rose" />
              </div>
              <p className="text-2xl font-bold font-display text-white mt-1.5">{stats.averagePlagiarismScore}%</p>
              <p className="text-[10px] text-neutral-500 mt-1">Global duplicate average</p>
            </div>

          </div>

          {/* Graphical Trends Vectors & Live System Logs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Trend Chart */}
            <div className="lg:col-span-7">
              <HistoricTrendsChart />
            </div>

            {/* Simulated Live System Logs outputs Terminal */}
            <div className="lg:col-span-5">
              <div className="p-5 rounded-xl border border-neutral-800 bg-black/90 font-mono text-xs text-brand-cyan relative h-56 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-2 mb-3 border-b border-neutral-900">
                    <span className="flex items-center text-[10px] text-neutral-400 uppercase tracking-wider"><Terminal className="h-4 w-4 text-brand-cyan mr-1.5 shrink-0" />SYSTEM INITIATION TEL</span>
                    <span className="flex h-1.5 w-1.5 rounded-full bg-brand-emerald" />
                  </div>

                  <div className="space-y-1.5 overflow-hidden">
                    {terminalLogs.map((log, idx) => (
                      <p key={idx} className="truncate select-none">
                        <span className="text-neutral-500">[{new Date().toLocaleTimeString()}]</span> {log}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="text-[9.5px] text-neutral-500 text-right pt-2 border-t border-neutral-900 animate-pulse">
                  WARDEN TELEMETRY FEED LIVE • CLEARANCE SYSTEM READY
                </div>
              </div>
            </div>

          </div>

          {/* Scanned and users streams tabular feeds */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Detailed Scans log feed */}
            <div className="lg:col-span-8 p-5 rounded-xl border border-neutral-900 bg-cyber-card/40">
              <div className="flex justify-between items-center mb-4 text-xs font-mono">
                <span className="font-bold text-white uppercase tracking-wider">System scans indexed today</span>
                <span className="text-brand-cyan cursor-pointer hover:underline" onClick={fetchStats}>Refresh records</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs font-sans text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-900 text-neutral-500 font-mono uppercase text-[9.5px]">
                      <th className="py-2.5">Document Title</th>
                      <th>Registrant Email</th>
                      <th>Plagiarism Match</th>
                      <th>AI Ratio</th>
                      <th>Time Registered</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-900 text-slate-300">
                    {stats.recentScansFeed.map((scanFeedObj) => (
                      <tr key={scanFeedObj.id} className="hover:bg-neutral-950/25 transition duration-150">
                        <td className="py-3 font-semibold text-white max-w-[150px] truncate">{scanFeedObj.title}</td>
                        <td className="text-neutral-400 font-mono text-[11px] truncate max-w-[150px]">{scanFeedObj.userEmail}</td>
                        <td className="font-semibold text-brand-cyan">{scanFeedObj.similarity}%</td>
                        <td className="font-semibold text-brand-purple">{scanFeedObj.aiScore}%</td>
                        <td className="text-neutral-500 text-[10px] font-mono">{new Date(scanFeedObj.timestamp).toLocaleTimeString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Node Alert system monitors cards */}
            <div className="lg:col-span-4 space-y-4">
              <div className="p-5 rounded-xl border border-neutral-900 bg-cyber-card/40">
                <span className="text-[10px] font-mono uppercase text-neutral-500 tracking-wider">Active System Monitors</span>
                
                <div className="space-y-3.5 mt-4">
                  {systemAlerts.map(alert => (
                    <div key={alert.title} className="p-3 bg-neutral-950/80 rounded border border-neutral-900 text-xs">
                      <p className="font-semibold text-white flex items-center space-x-1.5 leading-none">
                        <BadgeCheck className="h-4 w-4 text-brand-emerald shrink-0" />
                        <span>{alert.title}</span>
                      </p>
                      <p className="text-neutral-400 text-[10.5px] mt-1 pr-1">{alert.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
