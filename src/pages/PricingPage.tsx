import React, { useState } from "react";
import { Check, ShieldCheck, X, BadgePercent, Award, HeartHandshake } from "lucide-react";
import { motion } from "motion/react";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  desc: string;
  features: string[];
  omitted: string[];
  cta: string;
  popular: boolean;
  color: string;
}

export default function PricingPage({ onChoosePlan, activePlan = "Free" }: { onChoosePlan: (plan: string) => void, activePlan?: string }) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  const plans: PricingPlan[] = [
    {
      name: "Free",
      price: "0",
      period: "forever",
      desc: "Fundamental cognitive checks for individual student scholars.",
      features: [
        "Up to 5 documents per month",
        "AI Semantic Similarity Index checks",
        "Exact copy-paste sentence overlaps",
        "Highlighted suspicious text links",
        "General online reports",
      ],
      omitted: [
        "Interactive side-by-side matrices",
        "Deep AI rewrite spin unmasks",
        "Writing rhythm fingerprint cluster models",
        "API webhook LMS integrations",
        "Immutable blockchain staking",
      ],
      cta: "Current Active Tier",
      popular: false,
      color: "border-neutral-800 bg-neutral-950/40",
    },
    {
      name: "Pro",
      price: billingCycle === "monthly" ? "29" : "24",
      period: "month",
      desc: "Advanced tactical detection suite for graduate writers & researchers.",
      features: [
        "Uncapped workspace scanning",
        "AI Semantic Similarity Index checks",
        "Exact copy-paste sentence overlaps",
        "Deep AI rewrite spin unmasks",
        "Writing rhythm fingerprint cluster models",
        "Interactive side-by-side comparison",
        "Full high-fidelity PDF report printings",
        "Foreign multi-language translation traces",
      ],
      omitted: [
        "API webhook LMS integrations",
        "Immutable blockchain staking",
        "Bulk corporate token discounts",
      ],
      cta: "Establish Pro Node",
      popular: true,
      color: "border-brand-purple/40 bg-neutral-950/60 shadow-[0_0_20px_rgba(181,95,230,0.1)]",
    },
    {
      name: "Institution",
      price: billingCycle === "monthly" ? "199" : "159",
      period: "month",
      desc: "Total integrity architecture deployed for Universities and Corporates.",
      features: [
        "Custom administrative control panels",
        "Uncapped workspace scanning",
        "Deep AI rewrite spin unmasks",
        "Writing rhythm fingerprint cluster models",
        "Interactive side-by-side comparison",
        "LTI Canvas / Blackboard LMS plugins",
        "Dedicated API Rest webhook endpoints",
        "Immutable blockchain proof staking",
        "Active directory single sign-on (SSO)",
        "24/7 Chief Warden priority channels",
      ],
      omitted: [],
      cta: "Launch Enterprise Array",
      popular: false,
      color: "border-brand-cyan/40 bg-neutral-950/80 shadow-[0_0_25px_rgba(6,182,212,0.12)]",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-12 py-10 relative z-10 text-slate-100">
      
      {/* Pricing Header Title */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h2 className="text-xs font-mono font-bold tracking-widest text-brand-purple uppercase">PRICING PLANS LOGIC</h2>
        <h1 className="font-display text-3xl md:text-5xl font-extrabold text-white mt-2">Establish Your Integrity Node</h1>
        <p className="text-sm text-neutral-400 mt-2">Choose the bandwidth required to protect intellectual output. Lock plans with yearly billing to receive automatic 20% validation discounts.</p>
        
        {/* Toggle billing switches */}
        <div className="mt-8 inline-flex items-center space-x-3 bg-neutral-950/80 p-1 rounded-xl border border-neutral-800">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
              billingCycle === "monthly" ? "bg-neutral-900 text-brand-cyan" : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            Monthly Invoicing
          </button>
          
          <button
            onClick={() => setBillingCycle("yearly")}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer flex items-center space-x-1.5 ${
              billingCycle === "yearly" ? "bg-neutral-900 text-brand-purple" : "text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <span>Yearly (Save 20%)</span>
            <span className="bg-brand-purple/20 text-brand-purple text-[9px] px-1.5 py-0.5 rounded border border-brand-purple/30 font-bold uppercase tracking-wider">Discount</span>
          </button>
        </div>
      </div>

      {/* Pricing custom Cards Grid list layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
        {plans.map((plan) => {
          const isCurrentPlan = activePlan.toLowerCase() === plan.name.toLowerCase();
          
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden group ${plan.color}`}
            >
              
              {/* Popular tags label */}
              {plan.popular && (
                <div className="absolute top-4 right-4 bg-brand-purple/20 text-brand-purple border border-brand-purple/40 px-2.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider">
                  Highly Targeted
                </div>
              )}

              <div className="space-y-4">
                <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest">{plan.name} Tier</p>
                
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl font-extrabold font-display text-white">${plan.price}</span>
                  <span className="text-neutral-500 text-xs">/ {plan.period}</span>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed font-sans">{plan.desc}</p>
                
                <div className="h-px bg-neutral-900/60" />

                {/* Features loops checkmarks */}
                <ul className="space-y-2.5 text-xs text-slate-300 font-sans">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start space-x-2">
                      <Check className="h-4 w-4 text-brand-emerald shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                  
                  {plan.omitted.map((omit) => (
                    <li key={omit} className="flex items-start space-x-2 opacity-35 select-none line-through decoration-neutral-700">
                      <X className="h-4 w-4 text-brand-rose shrink-0 mt-0.5" />
                      <span>{omit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* pricing cta action triggers */}
              <button
                onClick={() => {
                  onChoosePlan(plan.name);
                }}
                className={`w-full py-3 px-4 rounded-xl mt-8 font-semibold text-xs tracking-wider uppercase cursor-pointer transition duration-200 ${
                  isCurrentPlan
                    ? "bg-neutral-850/60 border border-neutral-700 text-neutral-400 cursor-not-allowed"
                    : plan.name === "Pro"
                    ? "bg-gradient-to-r from-brand-cyan to-brand-purple text-white hover:opacity-90 shadow-md"
                    : "border border-neutral-800 bg-neutral-950/40 text-neutral-200 hover:bg-neutral-900 hover:border-neutral-700"
                }`}
              >
                {isCurrentPlan ? "Active Node Channel" : plan.cta}
              </button>

            </motion.div>
          );
        })}
      </div>

    </div>
  );
}
