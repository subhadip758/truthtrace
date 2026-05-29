import React, { useState } from "react";
import { User } from "../types";
import { Cpu, ShieldCheck, Mail, Lock, User as UserIcon, ShieldAlert, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthPagesProps {
  onLoginSuccess: (token: string, user: User) => void;
  onClose: () => void;
}

export default function AuthPages({ onLoginSuccess, onClose }: AuthPagesProps) {
  const [activeForm, setActiveForm] = useState<"login" | "register" | "forgot">("login");
  
  // Input fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<"student" | "academic">("student");

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    setSuccessMsg("");

    if (activeForm === "forgot") {
      setTimeout(() => {
        setSuccessMsg("We've transmitted reset coordinates to your security terminal!");
        setLoading(false);
      }, 1500);
      return;
    }

    try {
      const endpoint = activeForm === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload = activeForm === "login" 
        ? { email, password } 
        : { email, password, name: fullName, role };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Simulation authorization rejected.");
      }

      onLoginSuccess(data.token, data.user);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || "Credential authentication error.");
    } finally {
      setLoading(false);
    }
  };

  const runGoogleLogin = () => {
    setLoading(true);
    setErrorMessage("");
    // Simulate beautiful Google federated SSO authentication callback
    setTimeout(() => {
      const googleToken = "admin-user"; // Fallback directly into admin view
      const googleUser: User = {
        id: "admin-user",
        email: "warden@truthtrace.com",
        name: "Chief Cyber Warden",
        role: "admin",
        createdScans: 128,
        plan: "Institution",
        subscriptionStatus: "Active",
      };
      onLoginSuccess(googleToken, googleUser);
      onClose();
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl glass-panel border-neutral-800 p-6 relative overflow-hidden text-slate-100"
      >
        {/* Background neon dots */}
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-brand-cyan/20 blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-brand-purple/20 blur-2xl pointer-events-none" />

        {/* Exit cross */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-xs font-mono text-neutral-500 hover:text-white border border-neutral-900 bg-neutral-950 px-2 py-1 rounded hover:border-neutral-700 transition"
        >
          ESC
        </button>

        {/* Logo and titles */}
        <div className="flex flex-col items-center text-center pb-6">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center shadow-lg mb-3">
            <Cpu className="h-5 w-5 text-white" />
          </div>
          <h2 className="font-display text-xl font-bold tracking-wider">TRUTHTRACE SECURE TERMINAL</h2>
          <p className="text-[10px] uppercase font-mono text-brand-purple tracking-widest mt-1">Staking Intellect Integrity</p>
        </div>

        {/* Error/Success elements */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-950/30 rounded-lg border border-brand-rose/20 text-[11px] text-brand-rose font-mono flex items-center space-x-2">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 bg-emerald-950/30 rounded-lg border border-brand-emerald/20 text-[11px] text-brand-emerald font-mono flex items-center space-x-2">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {activeForm === "register" && (
              <motion.div
                key="register-fields"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase">Scholastic Name:</label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-3 h-4 w-4 text-neutral-550" />
                    <input
                      type="text"
                      required
                      placeholder="Alex Mercer"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-neutral-950/80 p-2.5 pl-10 rounded-xl text-xs text-slate-200 border border-neutral-900 focus:border-brand-cyan outline-none transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-neutral-400 uppercase">Select Role Pathway:</label>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setRole("student")}
                      className={`p-2 rounded-xl border text-center transition ${
                        role === "student" ? "border-brand-cyan text-brand-cyan bg-cyan-950/20" : "border-neutral-900 text-neutral-400"
                      }`}
                    >
                      Student/Writer
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole("academic")}
                      className={`p-2 rounded-xl border text-center transition ${
                        role === "academic" ? "border-brand-purple text-brand-purple bg-purple-950/20" : "border-neutral-900 text-neutral-400"
                      }`}
                    >
                      Academic Warden
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Email input (universal) */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-neutral-400 uppercase">Secure Credential (Email):</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-neutral-550" />
              <input
                type="email"
                required
                placeholder="scholar@truthtrace.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-950/80 p-2.5 pl-10 rounded-xl text-xs text-slate-200 border border-neutral-900 focus:border-brand-cyan outline-none transition"
              />
            </div>
          </div>

          {/* Password input (non-forgot forms) */}
          {activeForm !== "forgot" && (
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-neutral-400 uppercase">Access Passkey:</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-neutral-550" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-neutral-950/80 p-2.5 pl-10 rounded-xl text-xs text-slate-200 border border-neutral-900 focus:border-brand-cyan outline-none transition"
                />
              </div>
            </div>
          )}

          {/* Extra toggle settings */}
          {activeForm === "login" && (
            <div className="text-right">
              <button 
                type="button"
                onClick={() => setActiveForm("forgot")}
                className="text-[10px] font-mono text-brand-cyan hover:underline"
              >
                Forgot coordinates passkey?
              </button>
            </div>
          )}

          {/* Submit btn */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-xs font-bold tracking-wider uppercase text-white rounded-xl shadow-md hover:opacity-90 hover:scale-[1.01] transition"
          >
            {loading ? "COMMUNICATING PROTOCOL..." : activeForm === "login" ? "ESTABLISH NODE LINK" : activeForm === "forgot" ? "TRANSMIT ACCESS KEY" : "ESTABLISH LEDGER ACCOUNT"}
          </button>
        </form>

        {/* Federated logins / SSO simulators */}
        {activeForm === "login" && (
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 uppercase">
              <div className="h-px bg-neutral-900 flex-1" />
              <span className="px-2">Federated SSO Identity</span>
              <div className="h-px bg-neutral-900 flex-1" />
            </div>

            <button
              onClick={runGoogleLogin}
              disabled={loading}
              className="w-full py-2.5 rounded-xl border border-neutral-900 hover:border-brand-cyan/40 hover:bg-neutral-950 text-xs bg-neutral-950/60 font-semibold text-slate-100 flex items-center justify-center space-x-2 transition cursor-pointer"
            >
              <Cpu className="h-4 w-4 text-brand-cyan animate-pulse" />
              <span>Simulate Chief Admin warden login</span>
            </button>
          </div>
        )}

        {/* Lower toggles */}
        <div className="pt-5 mt-5 border-t border-neutral-900 text-center text-[11px] font-mono text-neutral-400 space-x-2">
          {activeForm === "login" ? (
            <>
              <span>Need scholastic entry parameters?</span>
              <button onClick={() => setActiveForm("register")} className="text-brand-purple hover:underline font-bold">Register Account</button>
            </>
          ) : (
            <>
              <span>Already in databases?</span>
              <button onClick={() => { setActiveForm("login"); setErrorMessage(""); }} className="text-brand-cyan hover:underline font-bold">Sign In terminal</button>
            </>
          )}
        </div>

      </motion.div>

    </div>
  );
}
