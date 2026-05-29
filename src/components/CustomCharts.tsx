import React from "react";
import { motion } from "motion/react";

// Helper color interpolation for safe/danger zones
const getCyberColor = (percentage: number) => {
  if (percentage < 20) return "#10b981"; // cyber-emerald
  if (percentage < 55) return "#06b6d4"; // cyber-cyan
  if (percentage < 75) return "#f59e0b"; // orange/amber
  return "#f43f5e"; // brand-rose
};

// 1. Plagiarism circular gauge
export function SimilarityGauge({ percentage, label = "Plagiarism Score" }: { percentage: number, label?: string }) {
  const radius = 60;
  const stroke = 10;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  const activeColor = getCyberColor(percentage);

  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-xl border border-neutral-800/60 bg-neutral-950/40 relative overflow-hidden group">
      {/* Decorative pulse glow */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl"
        style={{ background: `radial-gradient(circle, ${activeColor} 30%, transparent 70%)` }}
      />
      
      <div className="relative h-36 w-36 flex items-center justify-center">
        <svg className="absolute inset-0 h-full w-full transform -rotate-90">
          {/* Background circle track */}
          <circle
            stroke="rgba(255, 255, 255, 0.04)"
            fill="transparent"
            strokeWidth={stroke}
            r={normalizedRadius}
            cx={72}
            cy={72}
          />
          {/* Glowing indicator arc */}
          <motion.circle
            stroke={activeColor}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference + " " + circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${activeColor})` }}
            r={normalizedRadius}
            cx={72}
            cy={72}
          />
        </svg>

        {/* Floating text values */}
        <div className="text-center z-10 select-none">
          <motion.p 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-extrabold font-display leading-none tracking-tight"
            style={{ color: activeColor, textShadow: `0 0 10px ${activeColor}40` }}
          >
            {percentage}%
          </motion.p>
          <p className="text-[10px] uppercase font-mono text-neutral-400 mt-1 tracking-wider">
            {percentage < 20 ? "Original" : percentage < 55 ? "Moderate Match" : "Severe Leak"}
          </p>
        </div>
      </div>
      <p className="text-xs font-semibold text-neutral-300 mt-2">{label}</p>
    </div>
  );
}

// 2. AIDetectionMeter - Futuristic linear status diagnostic and analysis bars
export function AIDetectionMeter({ probability }: { probability: number }) {
  const isAISuspicious = probability > 50;
  const statusColor = isAISuspicious ? "#b55fe6" : "#06b6d4";

  return (
    <div className="p-5 rounded-xl border border-neutral-800/60 bg-neutral-950/40 relative group">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs font-mono text-neutral-400 tracking-wider">SECURE AI VALIDATOR</span>
        <span 
          className="px-2 py-0.5 rounded text-[10px] font-bold tracking-widest border"
          style={{ 
            color: statusColor, 
            borderColor: `${statusColor}40`,
            backgroundColor: `${statusColor}10`
          }}
        >
          {isAISuspicious ? "AI DETECTED" : "HUMAN VOICE"}
        </span>
      </div>

      <div className="flex items-baseline space-x-2">
        <span className="text-3xl font-extrabold font-display leading-none text-white">{probability}%</span>
        <span className="text-xs text-neutral-400">AI Synthesized Probability</span>
      </div>

      {/* Main progress slider */}
      <div className="w-full bg-neutral-900 rounded-full h-3.5 overflow-hidden mt-4 relative">
        <div 
          className="absolute inset-0 opacity-20 bg-linear-to-r"
          style={{ backgroundImage: `linear-gradient(to right, transparent, ${statusColor})` }}
        />
        <motion.div 
          initial={{ width: "0%" }}
          animate={{ width: `${probability}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ 
            background: `linear-gradient(to right, #06b6d4, ${statusColor})`,
            boxShadow: `0 0 15px ${statusColor}`
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-neutral-900 text-xs text-neutral-400 font-mono">
        <div>
          <p className="text-[10px]">Burstiness Score</p>
          <p className="text-white font-semibold mt-1">{isAISuspicious ? "Low (Repeated structures)" : "High (Varied complexity)"}</p>
        </div>
        <div>
          <p className="text-[10px]">Perplexity Score</p>
          <p className="text-white font-semibold mt-1">{isAISuspicious ? "Deterministic (Predictable)" : "Creative Complexity"}</p>
        </div>
      </div>
    </div>
  );
}

// 3. EmotionalToneChart - radial diagram showing narrative metrics
export function EmotionalToneChart({ tone, scores }: { tone: string, scores: { label: string, value: number }[] }) {
  return (
    <div className="p-5 rounded-xl border border-neutral-800/60 bg-neutral-950/40">
      <div className="mb-4">
        <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Semantic Sentiment Coordinates</h4>
        <p className="text-sm font-semibold text-white mt-1 capitalize">Tone: {tone}</p>
      </div>

      {/* Bar graph representing tone categories */}
      <div className="space-y-3.5">
        {scores.map((score, idx) => (
          <div key={score.label} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-neutral-300 font-medium">{score.label}</span>
              <span className="text-brand-cyan font-mono">{score.value}%</span>
            </div>
            <div className="h-1.5 w-full bg-neutral-900 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${score.value}%` }}
                transition={{ duration: 1, delay: idx * 0.1 }}
                className="h-full rounded-full bg-gradient-to-r from-brand-cyan to-brand-purple"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 4. RewriteSuspicionMeter - interactive tracking dial
export function RewriteSuspicionMeter({ index }: { index: number }) {
  const getLabel = (x: number) => {
    if (x < 30) return "Virtuous Structure (Unaltered sentence cadence)";
    if (x < 65) return "Active Rephrasing (Vocabulary alterations)";
    return "Heave Structural Masking (Synonym-swap bot patterns)";
  };

  const statusColor = index < 30 ? "#10b981" : index < 65 ? "#f59e0b" : "#f43f5e";

  return (
    <div className="p-5 rounded-xl border border-neutral-800/60 bg-neutral-950/40 font-mono">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs text-neutral-400 uppercase">Synonym CADENCE Index</span>
        <span 
          className="text-xs font-bold font-display"
          style={{ color: statusColor }}
        >
          {index}% SUSPICION
        </span>
      </div>

      <div className="h-2 w-full bg-neutral-900 rounded-lg relative overflow-hidden my-3">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${index}%` }}
          transition={{ duration: 1.1 }}
          className="h-full rounded-lg"
          style={{ backgroundColor: statusColor, boxShadow: `0 0 10px ${statusColor}` }}
        />
      </div>

      <p className="text-xs text-neutral-300 mt-2">{getLabel(index)}</p>
    </div>
  );
}

// 5. AI Writing Fingerprint Cluster
export function FingerprintRadar({ fingerprint }: { fingerprint: any }) {
  const { rhythmScore, lexicalDiversity, syntacticComplexity, vocabularyStyle } = fingerprint;

  // Render a responsive aesthetic SVG radar diagram
  const center = 100;
  const maxVal = 100;
  const radius = 70;

  // Convert scores to polygon coordinates
  const getCoord = (score: number, angle: number) => {
    const scale = (score / maxVal) * radius;
    const rad = (angle * Math.PI) / 180;
    const x = center + scale * Math.cos(rad);
    const y = center + scale * Math.sin(rad);
    return { x, y };
  };

  // 3 Points: top (270 deg), bottom-left (150 deg), bottom-right (30 deg)
  const p1 = getCoord(rhythmScore, 270);
  const p2 = getCoord(lexicalDiversity, 150);
  const p3 = getCoord(syntacticComplexity, 30);

  const pointsString = `${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`;

  // Polygon grid limits
  const grid1 = `${center},${center - radius} ${center - radius * 0.866},${center + radius * 0.5} ${center + radius * 0.866},${center + radius * 0.5}`;
  const grid2 = `${center},${center - radius * 0.5} ${center - radius * 0.433},${center + radius * 0.25} ${center + radius * 0.433},${center + radius * 0.25}`;

  return (
    <div className="p-5 rounded-xl border border-neutral-800/60 bg-cyber-card flex flex-col md:flex-row items-center justify-between gap-6">
      
      {/* Description text */}
      <div className="flex-1 space-y-4">
        <div>
          <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Cadence Fingerprinting</h4>
          <p className="text-lg font-bold font-display text-white mt-1">{vocabularyStyle}</p>
        </div>
        
        <div className="space-y-2 text-xs font-mono text-neutral-400">
          <div className="flex justify-between border-b border-neutral-900 pb-1.5Packed font-medium">
            <span className="text-neutral-400">Rhythm Cadence:</span>
            <span className="text-white">{rhythmScore}% reliability</span>
          </div>
          <div className="flex justify-between border-b border-neutral-900 pb-1.5">
            <span className="text-neutral-400">Lexical Richness:</span>
            <span className="text-white">{lexicalDiversity}% variety</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-400">Syntax Complexity:</span>
            <span className="text-white">{syntacticComplexity}% recursion</span>
          </div>
        </div>
      </div>

      {/* Grid SVG */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg h-full="true" w-full="true" viewBox="0 0 200 200" className="w-full h-full">
          {/* Circular/polygon grid track boundaries */}
          <polygon points={grid1} fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
          <polygon points={grid2} fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" strokeDasharray="3,3" />
          
          {/* Axis vectors */}
          <line x1={center} y1={center} x2={center} y2={center - radius} stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
          <line x1={center} y1={center} x2={center - radius * 0.866} y2={center + radius * 0.5} stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
          <line x1={center} y1={center} x2={center + radius * 0.866} y2={center + radius * 0.5} stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />

          {/* Value polygon shadow/glow */}
          {rhythmScore > 0 && (
            <motion.polygon
              initial={{ points: `${center},${center} ${center},${center} ${center},${center}` }}
              animate={{ points: pointsString }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              fill="rgba(6, 182, 212, 0.25)"
              stroke="#06b6d4"
              strokeWidth="2"
              className="filter drop-shadow-[0_0_4px_#06b6d4]"
            />
          )}

          {/* Metric Nodes */}
          {rhythmScore > 0 && (
            <>
              <circle cx={p1.x} cy={p1.y} r="3.5" fill="#ffffff" stroke="#06b6d4" strokeWidth="1.5" />
              <circle cx={p2.x} cy={p2.y} r="3.5" fill="#ffffff" stroke="#06b6d4" strokeWidth="1.5" />
              <circle cx={p3.x} cy={p3.y} r="3.5" fill="#ffffff" stroke="#06b6d4" strokeWidth="1.5" />
            </>
          )}

          {/* Labels */}
          <text x={center} y={center - radius - 5} fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="mono" textAnchor="middle">Rhythm</text>
          <text x={center - radius * 0.866 - 10} y={center + radius * 0.5 + 10} fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="mono" textAnchor="middle">Lexical</text>
          <text x={center + radius * 0.866 + 10} y={center + radius * 0.5 + 10} fill="rgba(255,255,255,0.6)" fontSize="8" fontFamily="mono" textAnchor="middle">Complexity</text>
        </svg>
      </div>

    </div>
  );
}

// 6. Security Integrity heatmap visualizer
export function ScanHeatmap({ matchSections, content }: { matchSections: any[], content: string }) {
  if (!content) return null;

  return (
    <div className="p-4 rounded-xl border border-neutral-800/60 bg-neutral-950/40">
      <p className="text-xs font-mono text-neutral-400 mb-2 uppercase tracking-wider">Semantic integrity landscape</p>
      <div className="flex flex-wrap gap-1 px-1 py-3 bg-neutral-900/40 rounded-lg max-h-36 overflow-y-auto border border-neutral-900">
        {content.split(/\s+/).slice(0, 150).map((word, index) => {
          // Check if any matchSection text includes this word to color it
          const isMatched = matchSections.some(sec => sec.text.toLowerCase().includes(word.toLowerCase()));
          return (
            <span 
              key={index} 
              className={`text-xs px-0.5 rounded transition duration-200 ${
                isMatched ? "bg-brand-rose/25 text-brand-rose border border-brand-rose/30 font-medium" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              {word}
            </span>
          );
        })}
        {content.split(/\s+/).length > 150 && (
          <span className="text-neutral-500 font-mono text-[10px]">...[truncated content overview]</span>
        )}
      </div>
    </div>
  );
}

// 7. General Admin Charts (Dynamic Trend vectors)
export function HistoricTrendsChart() {
  // SVG of daily usage stats
  const points = "10,130 40,110 70,120 100,80 130,95 160,50 190,65 220,30 250,45 280,20";
  const bgPolygon = "10,130 40,110 70,120 100,80 130,95 160,50 190,65 220,30 250,45 280,20 280,150 10,150";

  return (
    <div className="p-5 rounded-xl border border-neutral-800/60 bg-cyber-card relative">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h4 className="text-xs font-mono text-neutral-400 uppercase tracking-wider">Distributed Network Scan Metric</h4>
          <p className="text-lg font-bold font-display text-white mt-0.5">3.9K scans today</p>
        </div>
        <span className="text-xs font-mono text-brand-emerald">+28% vs yesterday</span>
      </div>

      <div className="w-full h-36">
        <svg className="w-full h-full" viewBox="0 0 300 150" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          
          <grid stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
          <line x1="0" y1="130" x2="300" y2="130" stroke="rgba(255,255,255,0.04)" />
          <line x1="0" y1="80" x2="300" y2="80" stroke="rgba(255,255,255,0.04)" />
          <line x1="0" y1="30" x2="300" y2="30" stroke="rgba(255,255,255,0.04)" />

          {/* Area gradient filled path */}
          <polygon points={bgPolygon} fill="url(#chartGlow)" />

          {/* Stroke line */}
          <polyline
            fill="none"
            stroke="#06b6d4"
            strokeWidth="3.5"
            points={points}
            style={{ filter: "drop-shadow(0 0 4px #06b6d4)" }}
          />

          {/* Dots on peak vertices */}
          <circle cx="160" cy="50" r="4" fill="#ffffff" stroke="#a855f7" strokeWidth="1.5" />
          <circle cx="280" cy="20" r="4" fill="#ffffff" stroke="#10b981" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="flex justify-between text-[10px] font-mono text-neutral-400 mt-2">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>23:59</span>
      </div>
    </div>
  );
}
