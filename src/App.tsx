/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Search, 
  Sparkles, 
  BookOpen, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  MapPin,
  Award,
  ChevronRight,
  Calculator
} from 'lucide-react';
import { getCollegeRecommendations, CollegeRecommendation } from './services/geminiService';

export default function App() {
  const [score, setScore] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<CollegeRecommendation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const scoreNum = parseInt(score);
    
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 300) {
      setError('Please enter a valid score between 0 and 300.');
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const recommendations = await getCollegeRecommendations(scoreNum);
      setResults(recommendations);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch recommendations. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4 md:p-8">
      {/* Mesh Backgrounds */}
      <div className="mesh-bg-1" />
      <div className="mesh-bg-2" />
      <div className="mesh-bg-3" />

      {/* Main Glass Container */}
      <div className="z-10 w-full max-w-6xl glass-pane rounded-[2.5rem] flex flex-col overflow-hidden min-h-[90vh]">
        {/* Navbar */}
        <nav className="px-8 py-6 flex flex-col md:flex-row justify-between items-center border-b border-white/5 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <GraduationCap className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white/90 uppercase">
              Predictive.<span className="text-indigo-400">CUET</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/10 text-indigo-300">
              SCQP09: Computer Science
            </div>
            {hasSearched && (
              <button 
                onClick={() => { setHasSearched(false); setResults([]); setScore(''); }}
                className="px-6 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-full text-xs font-bold transition-all shadow-lg shadow-indigo-500/20"
              >
                New Search
              </button>
            )}
          </div>
        </nav>

        <main className="flex-1 overflow-y-auto px-8 py-10">
          {!hasSearched ? (
            <div className="max-w-2xl mx-auto py-20 text-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 border border-white/10 mb-8">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Admission Counselor</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none text-white">
                  KNOW YOUR <span className="text-indigo-400">FUTURE.</span>
                </h1>
                <p className="text-lg text-white/60 mb-12 font-medium">
                  Enter your SCQP09 score to see which universities are waiting for you.
                </p>

                <form 
                  onSubmit={handleSearch}
                  className="p-2 bg-white/5 rounded-3xl border border-white/10 flex flex-col sm:flex-row gap-2"
                >
                  <div className="relative flex-grow">
                    <Calculator className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 w-5 h-5" />
                    <input 
                      type="number"
                      placeholder="Your score (0-300)"
                      value={score}
                      onChange={(e) => setScore(e.target.value)}
                      className="w-full bg-transparent pl-14 pr-6 py-5 rounded-2xl text-xl font-bold focus:outline-none placeholder:text-white/10 text-white"
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={loading}
                    className="bg-indigo-500 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-400 transition-all shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>Generate <ChevronRight className="w-5 h-5" /></>
                    )}
                  </button>
                </form>
                {error && <p className="mt-4 text-rose-400 font-bold text-sm">{error}</p>}
              </motion.div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column: Stats */}
              <div className="lg:col-span-4 space-y-6">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-8 glass-card border-indigo-500/20"
                >
                  <p className="text-[10px] uppercase tracking-widest text-indigo-300 font-black mb-1">Your Performance</p>
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-7xl font-black text-white leading-none">{score}</h2>
                    <span className="text-2xl text-white/20 font-light translate-y-[-4px]">/300</span>
                  </div>
                  <div className="mt-8 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${(parseInt(score)/300) * 100}%` }}
                      className="bg-indigo-500 h-full"
                    />
                  </div>
                  <p className="mt-6 text-sm text-white/40 leading-relaxed italic">
                    Based on your score of {score}, we've analyzed the current competitive landscape for Computer Science admissions.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-8 bg-indigo-500/10 border border-indigo-500/20 rounded-[2rem] relative overflow-hidden group"
                >
                  <Sparkles className="absolute top-4 right-4 w-12 h-12 text-indigo-500/20 group-hover:scale-125 transition-transform" />
                  <p className="text-[10px] uppercase tracking-widest text-indigo-400 font-black mb-4">Gemini AI Insight</p>
                  <p className="text-sm text-indigo-100/80 leading-relaxed font-medium italic">
                    "With a score of {score}, you are in a competitive position for several reputable central universities. Focus on universities with moderate cutoffs as safe bets while aiming for top-tier institutions in your first round of choices."
                  </p>
                </motion.div>
              </div>

              {/* Right Column: Results */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-2xl font-black tracking-tighter text-white">Recommended Institutions</h3>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">Showing {results.length} Predictions</span>
                </div>

                <div className="space-y-4">
                  {results.map((college, idx) => (
                    <motion.div 
                      key={college.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + (idx * 0.1) }}
                      className="group p-6 glass-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                    >
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-lg text-indigo-400 shadow-inner">
                          {college.name.split(' ').map(w => w[0]).join('').slice(0, 3).toUpperCase()}
                        </div>
                        <div>
                          <h4 className="font-black text-white text-xl tracking-tight leading-tight mb-1">{college.name}</h4>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-white/40 font-medium italic flex items-center gap-1">
                              <MapPin className="w-3 h-3" /> {college.location}
                            </span>
                            <span className="text-xs text-indigo-400/60 font-black uppercase tracking-tighter border-l border-white/10 pl-3">
                              Cutoff: {college.estimatedCutoff}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex md:flex-col items-center md:items-end justify-between w-full md:w-auto gap-3">
                        <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                          college.chances === 'High' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 
                          college.chances === 'Moderate' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                          'bg-rose-500/10 text-rose-400 border-rose-500/20'
                        }`}>
                          {college.chances} Probability
                        </div>
                        <button className="text-indigo-400 hover:text-indigo-300 font-bold text-xs uppercase tracking-widest flex items-center gap-1 group/btn">
                          View Details <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="px-10 py-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/20 font-black uppercase tracking-[0.3em]">
          <span>© 2026 Predictive CUET Intelligence</span>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              Gemini Engine Active
            </span>
          </div>
          <span>SCQP09 Counselor</span>
        </footer>
      </div>
    </div>
  );
}
