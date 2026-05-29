import React, { useState } from "react";
import { Cpu, Github, Twitter, Linkedin, Send, Mail, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput("");
    }
  };

  return (
    <footer id="main-footer" className="relative border-t border-neutral-900 bg-cyber-dark/95 py-12 px-6 md:px-12 mt-20 overflow-hidden">
      {/* Background flare */}
      <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-brand-purple/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-10 h-80 w-80 rounded-full bg-brand-cyan/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 font-display text-xl font-bold tracking-wider text-white">
              <div className="flex h-7 w-7 items-center justify-center rounded bg-gradient-to-tr from-brand-cyan to-brand-purple">
                <Cpu className="h-4 w-4 text-white" />
              </div>
              <span>TRUTH<span className="text-brand-cyan">TRACE</span></span>
            </div>
            <p className="text-sm text-neutral-400">
              The premier defensive decentralized validation layer for intellectual honesty in the era of generative AI. 
            </p>
            <div className="flex space-x-3 pt-2">
              <button className="h-8 w-8 rounded-full border border-neutral-800 bg-neutral-950 flex items-center justify-center text-neutral-400 hover:text-brand-cyan hover:border-brand-cyan cursor-pointer transition">
                <Twitter className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 rounded-full border border-neutral-800 bg-neutral-950 flex items-center justify-center text-neutral-400 hover:text-brand-purple hover:border-brand-purple cursor-pointer transition">
                <Linkedin className="h-4 w-4" />
              </button>
              <button className="h-8 w-8 rounded-full border border-neutral-800 bg-neutral-950 flex items-center justify-center text-neutral-400 hover:text-brand-emerald hover:border-brand-emerald cursor-pointer transition">
                <Github className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-cyan pl-2">
              Cyber Index
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li><button className="hover:text-white transition">Core Corex Engine</button></li>
              <li><button className="hover:text-white transition">Decentralized Proofs</button></li>
              <li><button className="hover:text-white transition">Neural Semantic API</button></li>
              <li><button className="hover:text-white transition">Academic Integrity Guidelines</button></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4 border-l-2 border-brand-purple pl-2">
              Integrations
            </h4>
            <ul className="space-y-2.5 text-sm text-neutral-400">
              <li><button className="hover:text-white transition">V1 Rest Endpoint Setup</button></li>
              <li><button className="hover:text-white transition">Canvas LMS Plugin</button></li>
              <li><button className="hover:text-white transition">Blockchain Verification</button></li>
              <li><button className="hover:text-white transition">Warden Compliance</button></li>
            </ul>
          </div>

          {/* Newsletter / Subscription */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold text-white text-sm uppercase tracking-wider border-l-2 border-brand-emerald pl-2">
              Intelligence Feed
            </h4>
            <p className="text-xs text-neutral-400">
              Receive automated tactical updates about localized neural rewrites and AI integrity metrics.
            </p>
            
            {subscribed ? (
              <div className="p-3 bg-neutral-900 border border-brand-emerald/30 text-brand-emerald rounded-lg text-xs font-semibold">
                Intelligence link established!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex h-10 w-full overflow-hidden rounded-lg border border-neutral-800 bg-cyber-dark">
                <input
                  type="email"
                  required
                  placeholder="Security credential (email)"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="flex-1 bg-transparent px-3 text-xs text-white placeholder-neutral-500 outline-none"
                />
                <button
                  type="submit"
                  className="flex h-full w-10 items-center justify-center bg-gradient-to-r from-brand-cyan to-brand-purple text-white hover:opacity-90 cursor-pointer transition"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
            
            <div className="flex items-center space-x-1.5 text-[10px] text-brand-cyan">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Federal Integrity Compliance Standard V2.9</span>
            </div>
          </div>

        </div>

        {/* Division border */}
        <div className="h-px bg-neutral-900 my-10" />

        {/* Legal & Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© 2026 TRUTHTRACE INC. DECENTRALIZED PROTOCOL. SECURED IN COLD CONTAINMENT.</p>
          <div className="flex space-x-4">
            <button className="hover:text-neutral-400 transition">Security Protocol</button>
            <span>•</span>
            <button className="hover:text-neutral-400 transition">Terms of Access</button>
            <span>•</span>
            <button className="hover:text-neutral-400 transition">Decentralized Ledger Node</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
