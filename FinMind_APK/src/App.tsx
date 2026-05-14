import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  History, 
  Zap, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  Brain, 
  Clock, 
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  ChevronLeft
} from 'lucide-react';
import { cn, formatCurrency } from './lib/utils';
import { INITIAL_PORTFOLIO, MOCK_HISTORY, type EmotionState } from './types';
import { AreaChart, Area, ResponsiveContainer, YAxis, XAxis, Tooltip } from 'recharts';

// --- Components ---

const EmotionalRiskGauge = ({ score }: { score: number }) => {
  const getColor = (s: number) => {
    if (s < 30) return 'text-emerald-400';
    if (s < 70) return 'text-amber-400';
    return 'text-rose-500';
  };

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg className="w-32 h-32 transform -rotate-90">
        <circle
          cx="64"
          cy="64"
          r="58"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          className="text-neutral-800"
        />
        <motion.circle
          cx="64"
          cy="64"
          r="58"
          stroke="currentColor"
          strokeWidth="8"
          fill="transparent"
          strokeDasharray={364.4}
          initial={{ strokeDashoffset: 364.4 }}
          animate={{ strokeDashoffset: 364.4 - (364.4 * score) / 100 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={cn(getColor(score), "transition-colors duration-500")}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold font-mono">{score}</span>
        <span className="text-[10px] uppercase tracking-widest text-neutral-500">Risk</span>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'history' | 'simulator'>('dashboard');
  const [portfolio, setPortfolio] = useState(INITIAL_PORTFOLIO);
  const [showInsight, setShowInsight] = useState(false);
  const [showDetailedAnalysis, setShowDetailedAnalysis] = useState(false);
  const [decisionResult, setDecisionResult] = useState<'waited' | 'proceeded' | null>(null);

  const handleSellAll = () => {
    setShowInsight(true);
    setShowDetailedAnalysis(false);
  };

  const handleWait = () => {
    setDecisionResult('waited');
    setShowInsight(false);
  };

  const handleProceed = () => {
    setDecisionResult('proceeded');
    setShowInsight(false);
  };

  const resetSimulation = () => {
    setDecisionResult(null);
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-bg-dark border-x border-border-dark flex flex-col relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-brand-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-brand-secondary/10 rounded-full blur-[100px]" />

      {/* Header */}
      <header className="p-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          {activeTab !== 'dashboard' && (
            <button 
              onClick={() => setActiveTab('dashboard')} 
              className="p-1 -ml-1 hover:bg-neutral-800 rounded-lg transition-colors text-neutral-400 hover:text-white"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg flex items-center justify-center neon-glow-blue">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">FinMind</h1>
        </div>
        <div className="px-3 py-1 bg-neutral-800/50 rounded-full border border-border-dark flex items-center gap-2">
          <div className={cn(
            "w-2 h-2 rounded-full animate-pulse",
            portfolio.currentEmotion === 'Panic' ? "bg-rose-500" : "bg-emerald-400"
          )} />
          <span className="text-xs font-medium text-neutral-300">{portfolio.currentEmotion} Mode</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-6 pb-24 z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Portfolio Card */}
              <div className="glass-card p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-neutral-400 text-sm font-medium">Total Portfolio</p>
                    <h2 className="text-3xl font-bold font-mono tracking-tighter">
                      {formatCurrency(portfolio.totalValue)}
                    </h2>
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold",
                    portfolio.dailyChange >= 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"
                  )}>
                    {portfolio.dailyChange >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    {Math.abs(portfolio.dailyChangePercent)}%
                  </div>
                </div>
                
                {/* Simple Chart Simulation */}
                <div className="h-24 w-full opacity-50">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={[
                      { v: 100 }, { v: 120 }, { v: 110 }, { v: 140 }, { v: 130 }, { v: 95 }, { v: 90 }
                    ]}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Area type="monotone" dataKey="v" stroke="#3b82f6" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Emotional Risk Section */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 flex flex-col items-center justify-center gap-3">
                  <EmotionalRiskGauge score={portfolio.emotionalRiskScore} />
                  <p className="text-xs text-neutral-400 text-center font-medium">Emotional Risk Score</p>
                </div>
                <div className="glass-card p-4 flex flex-col justify-between">
                  <div className="space-y-1">
                    <p className="text-xs text-neutral-400 font-medium">Detected State</p>
                    <p className={cn(
                      "text-lg font-bold",
                      portfolio.currentEmotion === 'Panic' ? "text-rose-500" : "text-emerald-400"
                    )}>{portfolio.currentEmotion}</p>
                  </div>
                  <div className="pt-4 border-t border-border-dark">
                    <p className="text-[10px] text-neutral-500 uppercase tracking-widest leading-relaxed">
                      AI detects high volatility stress in your recent interactions.
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Action Simulation Trigger */}
              <button 
                onClick={() => setActiveTab('simulator')}
                className="w-full glass-card p-4 flex items-center justify-between group hover:border-brand-primary transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center text-brand-primary">
                    <Zap size={20} />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-sm">Decision Simulator</p>
                    <p className="text-xs text-neutral-500">Test your bias in market drops</p>
                  </div>
                </div>
                <ArrowRight size={18} className="text-neutral-600 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
              </button>
            </motion.div>
          )}

          {activeTab === 'simulator' && (
            <motion.div
              key="simulator"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="glass-card p-6 border-rose-500/30 bg-rose-500/5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-rose-500/20 rounded-full flex items-center justify-center text-rose-500">
                    <AlertTriangle size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold">Market Alert</h3>
                    <p className="text-xs text-rose-400 font-medium">High Volatility Detected</p>
                  </div>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed mb-6">
                  The market has dropped <span className="text-rose-500 font-bold">5.2%</span> in the last 60 minutes. Your portfolio is down <span className="text-rose-500 font-bold">{formatCurrency(62250)}</span>.
                </p>
                
                <div className="space-y-3">
                  <button 
                    onClick={handleSellAll}
                    className="w-full py-4 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    Sell All Positions
                  </button>
                  <button 
                    onClick={() => setActiveTab('dashboard')}
                    className="w-full py-4 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-xl transition-colors"
                  >
                    Wait & Monitor
                  </button>
                </div>
              </div>

              <div className="p-4 bg-brand-primary/5 border border-brand-primary/20 rounded-xl">
                <div className="flex gap-3">
                  <Brain size={18} className="text-brand-primary shrink-0" />
                  <p className="text-xs text-neutral-400 leading-relaxed italic">
                    "AI Note: Your heart rate and interaction speed suggest a high level of Panic. Decisions made now are likely driven by Loss Aversion bias."
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Financial Mirror</h2>
                <div className="text-[10px] bg-brand-secondary/20 text-brand-secondary px-2 py-1 rounded border border-brand-secondary/30 font-bold uppercase tracking-widest">
                  Behavioral History
                </div>
              </div>

              {/* Analytics Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4">
                  <p className="text-[10px] text-neutral-500 uppercase font-bold mb-1">Emotional Loss</p>
                  <p className="text-xl font-bold text-rose-500 font-mono tracking-tighter">-{formatCurrency(30500)}</p>
                </div>
                <div className="glass-card p-4">
                  <p className="text-[10px] text-neutral-500 uppercase font-bold mb-1">Primary Bias</p>
                  <p className="text-xl font-bold text-brand-secondary">Panic Sell</p>
                </div>
              </div>

              <div className="glass-card overflow-hidden">
                <div className="p-4 border-b border-border-dark bg-neutral-900/50">
                  <p className="text-xs font-bold text-neutral-400">Past Decisions</p>
                </div>
                <div className="divide-y divide-border-dark">
                  {MOCK_HISTORY.map((item) => (
                    <div key={item.id} className="p-4 space-y-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs text-neutral-500 font-medium">{item.date}</p>
                          <p className="font-bold text-sm">{item.action}</p>
                        </div>
                        <div className={cn(
                          "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                          item.emotion === 'Panic' ? "bg-rose-500/10 text-rose-500" : 
                          item.emotion === 'FOMO' ? "bg-amber-500/10 text-amber-500" : "bg-emerald-500/10 text-emerald-500"
                        )}>
                          {item.emotion}
                        </div>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-neutral-400">Outcome: <span className={item.outcome === 'Loss' ? 'text-rose-400' : 'text-emerald-400'}>{formatCurrency(item.value)}</span></span>
                        <span className="text-neutral-500 italic">Bias: {item.bias}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 glass-card border-brand-primary/30 bg-brand-primary/5">
                <p className="text-xs font-bold text-brand-primary mb-2 flex items-center gap-2">
                  <Brain size={14} /> Behavioral Insight
                </p>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  "You tend to sell during volatility spikes. This has cost you an estimated <span className="text-rose-400 font-bold">{formatCurrency(42000)}</span> in potential gains over the last 6 months."
                </p>
              </div>

              <div className="glass-card p-4 space-y-3">
                <h3 className="text-sm font-bold">Bias Distribution</h3>
                <div className="space-y-2">
                  {[
                    { label: 'Loss Aversion', value: 65, color: 'bg-rose-500' },
                    { label: 'Herd Mentality', value: 25, color: 'bg-amber-500' },
                    { label: 'Recency Bias', value: 10, color: 'bg-brand-primary' },
                  ].map((bias) => (
                    <div key={bias.label} className="space-y-1">
                      <div className="flex justify-between text-[10px] uppercase tracking-wider font-bold text-neutral-500">
                        <span>{bias.label}</span>
                        <span>{bias.value}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${bias.value}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className={cn("h-full rounded-full", bias.color)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decision Intervention Overlay */}
      <AnimatePresence>
        {showInsight && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-bg-dark/95 backdrop-blur-xl p-6 flex flex-col justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="space-y-8 relative"
            >
              <button 
                onClick={() => setShowInsight(false)}
                className="absolute -top-12 left-0 p-2 bg-neutral-800/50 rounded-full hover:bg-neutral-800 transition-colors text-neutral-400 hover:text-white"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-rose-500/20 rounded-full flex items-center justify-center text-rose-500 neon-glow-purple">
                  <ShieldAlert size={40} />
                </div>
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold">Emotional Intervention</h2>
                  <p className="text-neutral-400 text-sm">AI detected high-risk emotional state</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="glass-card p-5 border-rose-500/30 bg-rose-500/5 space-y-4">
                  <div className="flex justify-between items-center border-b border-border-dark pb-3">
                    <span className="text-sm text-neutral-400">Emotional Risk Score</span>
                    <span className="text-xl font-bold text-rose-500 font-mono">78 – HIGH</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center shrink-0">
                        <History size={12} className="text-neutral-400" />
                      </div>
                      <p className="text-xs text-neutral-300">
                        <span className="font-bold text-white">3 similar events</span> detected in your history.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0">
                        <TrendingDown size={12} className="text-rose-400" />
                      </div>
                      <p className="text-xs text-neutral-300">
                        Last time you sold in this state <span className="text-neutral-500">(March 15, 2024)</span> → <span className="text-rose-400 font-bold">Loss: -18%</span>
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <TrendingUp size={12} className="text-emerald-400" />
                      </div>
                      <p className="text-xs text-neutral-300">
                        Counterfactual: If you had waited → <span className="text-emerald-400 font-bold">+₹42,000 gain</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border-dark flex justify-between items-center">
                    <span className="text-[10px] text-neutral-500 uppercase font-bold tracking-widest">AI Confidence</span>
                    <span className="text-xs font-bold text-brand-primary">87%</span>
                  </div>
                </div>

                {/* Detailed Analysis Toggle */}
                <div className="glass-card overflow-hidden transition-all duration-500">
                  <button 
                    onClick={() => setShowDetailedAnalysis(!showDetailedAnalysis)}
                    className="w-full p-4 flex items-center justify-between hover:bg-neutral-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Brain size={16} className="text-brand-secondary" />
                      <span className="text-sm font-bold">Detailed Analysis</span>
                    </div>
                    <motion.div
                      animate={{ rotate: showDetailedAnalysis ? 180 : 0 }}
                    >
                      <ArrowRight size={16} className="text-neutral-500 rotate-90" />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {showDetailedAnalysis && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-4 pb-4 space-y-4"
                      >
                        <div className="space-y-2">
                          <p className="text-xs font-bold text-brand-secondary uppercase tracking-wider">Detected Pattern: Loss Aversion</p>
                          <p className="text-xs text-neutral-400 leading-relaxed">
                            Your current behavior matches a classic "Loss Aversion" pattern. Psychologically, the pain of losing ₹62,250 is felt twice as strongly as the joy of gaining the same amount. This leads to premature selling during temporary dips.
                          </p>
                        </div>
                        
                        <div className="p-3 bg-neutral-900 rounded-lg border border-border-dark">
                          <p className="text-[10px] font-bold text-neutral-500 uppercase mb-2">Historical Impact Analysis</p>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs">
                              <span className="text-neutral-400">Avg. Recovery Time</span>
                              <span className="text-white font-mono">4.2 Days</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-neutral-400">Missed Upside (Avg)</span>
                              <span className="text-emerald-400 font-mono">+12.4%</span>
                            </div>
                          </div>
                        </div>

                        <p className="text-[10px] text-neutral-500 italic leading-relaxed">
                          "Insight: By selling now, you are 'locking in' a temporary loss and converting it into a permanent one. Your history shows that 85% of your panic sells were followed by a market rebound within 72 hours."
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={handleWait}
                    className="w-full py-4 bg-brand-primary hover:bg-brand-primary/90 text-white font-bold rounded-xl transition-all neon-glow-blue flex items-center justify-center gap-2"
                  >
                    <Clock size={18} /> Wait 24 Hours (Recommended)
                  </button>
                  <button 
                    onClick={handleProceed}
                    className="w-full py-4 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 font-bold rounded-xl transition-colors"
                  >
                    Proceed Anyway
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result Overlay */}
      <AnimatePresence>
        {decisionResult && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-[60] bg-bg-dark flex flex-col items-center justify-center p-8 text-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-6"
            >
              <div className={cn(
                "w-24 h-24 rounded-full flex items-center justify-center mx-auto",
                decisionResult === 'waited' ? "bg-emerald-500/20 text-emerald-500 neon-glow-blue" : "bg-rose-500/20 text-rose-500"
              )}>
                {decisionResult === 'waited' ? <CheckCircle2 size={48} /> : <XCircle size={48} />}
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">
                  {decisionResult === 'waited' ? "Decision Paused" : "Trade Executed"}
                </h3>
                <p className="text-neutral-400 leading-relaxed">
                  {decisionResult === 'waited' 
                    ? "Smart move. You've avoided a potential emotional loss of ₹42,000. Let's review in 24 hours."
                    : "Decision recorded. Note that this action was flagged as high emotional risk. Outcome may be impacted by bias."}
                </p>
              </div>
              <button 
                onClick={resetSimulation}
                className="px-8 py-3 bg-neutral-800 rounded-full font-bold text-sm hover:bg-neutral-700 transition-colors"
              >
                Back to Dashboard
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 p-4 bg-bg-dark/80 backdrop-blur-lg border-t border-border-dark flex justify-around items-center z-20">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            activeTab === 'dashboard' ? "text-brand-primary" : "text-neutral-500"
          )}
        >
          <LayoutDashboard size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab('simulator')}
          className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            activeTab === 'simulator' ? "text-brand-primary" : "text-neutral-500"
          )}
        >
          <Zap size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Sim</span>
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={cn(
            "flex flex-col items-center gap-1 transition-colors",
            activeTab === 'history' ? "text-brand-primary" : "text-neutral-500"
          )}
        >
          <History size={20} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Mirror</span>
        </button>
      </nav>
    </div>
  );
}
