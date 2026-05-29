import React, { useState, useEffect } from "react";
import { User } from "../types";
import { ShieldCheck, Cpu, Menu, X, User as UserIcon, LogOut, ChevronDown, Award, Key, Settings } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentUser: User | null;
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onLogout: () => void;
  onSwitchUser: (role: "student" | "academic" | "admin") => void;
  openAuthModal: () => void;
  userApiKey: string;
  setUserApiKey: (key: string) => void;
}

export default function Navbar({
  currentUser,
  currentTab,
  setCurrentTab,
  onLogout,
  onSwitchUser,
  openAuthModal,
  userApiKey,
  setUserApiKey,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [tempKey, setTempKey] = useState(userApiKey);

  useEffect(() => {
    setTempKey(userApiKey);
  }, [userApiKey]);

  const navItems = [
    { id: "landing", label: "Overview" },
    { id: "demo", label: "Interactive Demo" },
    { id: "dashboard", label: "Core Corex Dashboard" },
    { id: "pricing", label: "SaaS Plans" },
    { id: "collab", label: "Collab Room" },
    { id: "admin", label: " Warden Admin Panel", role: ["admin", "academic"] },
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full px-4 py-3 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl glass-panel-glow px-5 py-3 shadow-lg">
        {/* Logo */}
        <div 
          onClick={() => handleNavClick("landing")} 
          className="flex cursor-pointer items-center space-x-2 font-display text-2xl font-bold tracking-wider text-white"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-950 border border-brand-cyan shadow-[0_0_10px_rgba(6,182,212,0.3)]">
            <Cpu className="h-5 w-5 text-brand-cyan" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-0 rounded-lg border border-dashed border-brand-cyan/40 scale-110"
            />
          </div>
          <span className="bg-gradient-to-r from-white via-slate-200 to-brand-cyan bg-clip-text text-transparent">
            TRUTH<span className="text-brand-purple">TRACE</span>
          </span>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            // Check roles
            if (item.role && currentUser && !item.role.includes(currentUser.role)) {
              return null;
            }

            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 font-sans text-sm font-medium tracking-wide transition-all duration-300 rounded-lg cursor-pointer ${
                  isActive ? "text-brand-cyan" : "text-neutral-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavBG"
                    className="absolute inset-0 bg-neutral-900/80 border border-brand-cyan/20 rounded-lg -z-10 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {item.label}
                  {item.role && (
                    <span className="inline-block px-1.5 py-0.5 text-[9px] bg-brand-purple/20 text-brand-purple rounded border border-brand-purple/30">
                      Warden
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Simulation Persona switcher & Auth Controls */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={() => setSettingsModalOpen(true)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs border tracking-tight transition duration-200 cursor-pointer ${
              userApiKey 
                ? "bg-emerald-950/20 text-emerald-400 border-emerald-800/40 hover:bg-emerald-900/30 hover:border-emerald-500" 
                : "bg-amber-950/20 text-amber-400 border-amber-800/40 hover:bg-amber-900/30 hover:border-amber-500"
            }`}
            title="Configure API Connections"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${userApiKey ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-pulse"}`} />
            <span className="font-mono">{userApiKey ? "REAL API ACTIVE" : "SIMULATION MODE"}</span>
            <Settings className="h-3.5 w-3.5 ml-1 opacity-70" />
          </button>
          {currentUser ? (
            <div className="relative">
              <button
                id="user-profile-menu-button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg border border-neutral-800 bg-neutral-950/65 cursor-pointer hover:border-brand-purple transition-all duration-200"
              >
                <div className="h-6 w-6 rounded-md bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center">
                  <UserIcon className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="text-left text-xs">
                  <p className="font-semibold text-white tracking-tight">{currentUser.name}</p>
                  <p className="text-[10px] text-neutral-400 capitalize">{currentUser.role} • {currentUser.plan}</p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 rounded-lg border border-neutral-800 bg-cyber-card p-2 shadow-2xl z-50"
                    >
                      <div className="px-3 py-2 border-b border-neutral-800 text-xs mb-1">
                        <p className="text-neutral-400">Simulation Persona Switcher</p>
                        <p className="text-[10px] text-brand-cyan mt-1">Explore all role dashboards:</p>
                      </div>
                      
                      <button
                        onClick={() => { onSwitchUser("student"); setDropdownOpen(false); }}
                        className={`w-full text-left flex items-center justify-between px-3 py-1.5 rounded text-xs transition ${
                          currentUser.role === "student" ? "bg-cyan-950/40 text-brand-cyan font-medium" : "text-neutral-300 hover:bg-neutral-800"
                        }`}
                      >
                        <span>Student (Alex Mercer)</span>
                        <span className="text-[10px] opacity-60">Free</span>
                      </button>

                      <button
                        onClick={() => { onSwitchUser("academic"); setDropdownOpen(false); }}
                        className={`w-full text-left flex items-center justify-between px-3 py-1.5 rounded text-xs transition ${
                          currentUser.role === "academic" ? "bg-purple-950/40 text-brand-purple font-medium" : "text-neutral-300 hover:bg-neutral-800"
                        }`}
                      >
                        <span>Academic Admin (Dr. Smith)</span>
                        <span className="text-[10px] opacity-60 font-semibold text-brand-purple">Pro</span>
                      </button>

                      <button
                        onClick={() => { onSwitchUser("admin"); setDropdownOpen(false); }}
                        className={`w-full text-left flex items-center justify-between px-3 py-1.5 rounded text-xs transition ${
                          currentUser.role === "admin" ? "bg-emerald-950/40 text-brand-emerald font-medium" : "text-neutral-300 hover:bg-neutral-800"
                        }`}
                      >
                        <span>Chief Warden (Admin)</span>
                        <span className="text-[10px] opacity-60 font-bold text-brand-emerald">Corp</span>
                      </button>

                      <div className="h-px bg-neutral-800 my-1.5" />

                      <button
                        onClick={() => { onLogout(); setDropdownOpen(false); }}
                        className="w-full text-left flex items-center space-x-2 px-3 py-1.5 rounded text-xs text-brand-rose hover:bg-brand-rose/10 transition"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Sign Out Demo</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={openAuthModal}
              className="px-5 py-2 cursor-pointer bg-gradient-to-r from-brand-cyan to-brand-purple text-xs font-semibold tracking-wider text-white rounded-lg shadow-md hover:shadow-cyan-500/20 hover:scale-105 transition duration-200"
            >
              INITIALIZE TERMINAL
            </button>
          )}
        </div>

        {/* Mobile Hamburger menu */}
        <div className="flex lg:hidden items-center space-x-3">
          <button
            onClick={() => setSettingsModalOpen(true)}
            className={`p-1.5 rounded border transition duration-200 cursor-pointer ${
              userApiKey 
                ? "bg-emerald-950/20 text-emerald-400 border-emerald-800/40 hover:bg-emerald-900/30" 
                : "bg-amber-950/20 text-amber-400 border-amber-800/40 hover:bg-amber-900/30"
            }`}
            title="Configure API Connections"
          >
            <Settings className="h-4 w-4" />
          </button>
          {currentUser && (
            <div className="text-right text-xs pr-1">
              <span className="text-[10px] text-brand-cyan border border-brand-cyan/25 px-1.5 py-0.5 rounded capitalize">
                {currentUser.role}
              </span>
            </div>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-neutral-400 hover:text-white transition duration-200"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-2 rounded-2xl glass-panel-glow border border-neutral-800 p-4 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                if (item.role && currentUser && !item.role.includes(currentUser.role)) {
                  return null;
                }
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium tracking-wide transition ${
                      isActive 
                        ? "bg-gradient-to-r from-cyan-950/30 to-purple-950/30 text-brand-cyan border-l-2 border-brand-cyan" 
                        : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}

              <div className="h-px bg-neutral-800 my-2" />

              {currentUser ? (
                <div className="p-2 bg-neutral-950/40 rounded-lg space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="h-8 w-8 rounded bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center">
                      <UserIcon className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-white text-xs">{currentUser.name}</p>
                      <p className="text-[10px] text-neutral-400">{currentUser.email}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-1 text-[10px]">
                    <button
                      onClick={() => onSwitchUser("student")}
                      className={`py-1 rounded border text-center transition ${
                        currentUser.role === "student" ? "border-brand-cyan text-brand-cyan bg-cyan-950/30" : "border-neutral-800 text-neutral-400"
                      }`}
                    >
                      Student
                    </button>
                    <button
                      onClick={() => onSwitchUser("academic")}
                      className={`py-1 rounded border text-center transition ${
                        currentUser.role === "academic" ? "border-brand-purple text-brand-purple bg-purple-950/30" : "border-neutral-800 text-neutral-400"
                      }`}
                    >
                      Academic
                    </button>
                    <button
                      onClick={() => onSwitchUser("admin")}
                      className={`py-1 rounded border text-center transition ${
                        currentUser.role === "admin" ? "border-brand-emerald text-brand-emerald bg-emerald-950/30" : "border-neutral-800 text-neutral-400"
                      }`}
                    >
                      Warden
                    </button>
                  </div>

                  <button
                    onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                    className="w-full flex items-center justify-center space-x-2 py-2 rounded text-xs bg-brand-rose/10 text-brand-rose font-medium border border-brand-rose/20"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out Demo</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setMobileMenuOpen(false); openAuthModal(); }}
                  className="w-full py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-center text-xs font-semibold tracking-wider text-white rounded-lg shadow-md"
                >
                  INITIALIZE TERMINAL
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Modal for API Key Configuration */}
      <AnimatePresence>
        {settingsModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSettingsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-md bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl z-10"
            >
              <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
                <div className="flex items-center space-x-2">
                  <Key className="h-5 w-5 text-brand-cyan" />
                  <span className="font-display font-bold text-white tracking-wide uppercase text-sm">
                    TruthTrace API Settings
                  </span>
                </div>
                <button
                  onClick={() => setSettingsModalOpen(false)}
                  className="p-1 hover:bg-neutral-800 rounded text-neutral-400 hover:text-white transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="py-4 space-y-4 text-xs">
                <p className="text-neutral-400 leading-relaxed">
                  To run live, real-time plagiarism and AI content checking against the Google search index, please enter a valid Google Gemini API Key.
                </p>

                <div className="bg-slate-950/80 p-3 rounded-lg border border-neutral-900/60 flex items-start gap-2.5">
                  <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded font-mono font-bold uppercase shrink-0 mt-0.5">
                    Notice
                  </span>
                  <p className="text-neutral-500 text-[11px] leading-tight">
                    If no API key is provided, TruthTrace runs in a safe simulated mode with static/seeded database mock results.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-slate-300 font-mono font-bold uppercase tracking-wider text-[10px]">
                    Gemini API Key
                  </label>
                  <input
                    type="password"
                    placeholder="Enter your Gemini API key (AIzaSy...)"
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    className="w-full bg-slate-950 border border-neutral-800 rounded-lg px-3 py-2 text-white font-mono text-xs focus:outline-none focus:border-brand-cyan transition"
                  />
                </div>

                <a
                  href="https://aistudio.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-brand-cyan hover:underline hover:text-cyan-300 font-medium transition"
                >
                  Get a free Gemini API Key from Google AI Studio &rarr;
                </a>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-neutral-800 mt-2">
                <button
                  onClick={() => setSettingsModalOpen(false)}
                  className="px-3.5 py-1.5 rounded-lg text-xs hover:bg-neutral-800 text-neutral-400 hover:text-white transition font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setUserApiKey(tempKey);
                    setSettingsModalOpen(false);
                  }}
                  className="px-4 py-1.5 bg-brand-cyan hover:bg-cyan-400 text-neutral-950 font-bold rounded-lg text-xs tracking-wider transition duration-200"
                >
                  SAVE CONFIG
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
}
