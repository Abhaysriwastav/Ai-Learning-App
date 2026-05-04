import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import InteractiveDemo from './InteractiveDemo';
import AITutor from './AITutor';
import MermaidDiagram from './MermaidDiagram';

export default function CoursePlayer({ question, isCompleted, onMarkComplete, onNext }) {
  if (!question) return null;
  const Icon = LucideIcons[question.icon] || LucideIcons.HelpCircle;

  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={question.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-5xl mx-auto pb-20"
      >
        <div className="glass-card rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 mb-16 text-center md:text-left">
            <div className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-6 rounded-[2rem] shadow-2xl shadow-purple-500/30 shrink-0 transform hover:rotate-6 transition-transform duration-500">
              <Icon size={48} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
                <span className="bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border border-blue-500/20">
                  Engineering Track
                </span>
                {isCompleted && (
                  <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border border-emerald-500/20 flex items-center gap-2">
                    <LucideIcons.CheckCircle size={14} /> Completed
                  </span>
                )}
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tighter">
                {question.q}
              </h2>
            </div>
          </div>

          {/* ELI4 Intro */}
          <div className="bg-gradient-to-r from-blue-600/10 to-purple-600/10 border-l-8 border-blue-500 p-8 rounded-r-[2.5rem] mb-12 shadow-inner">
            <h4 className="text-blue-400 font-black uppercase tracking-[0.2em] text-xs mb-4 flex items-center gap-3">
              <LucideIcons.Baby size={20} /> Concept Analogy
            </h4>
            <p className="text-2xl md:text-3xl text-slate-100 leading-tight font-black tracking-tight">
              {question.eli4}
            </p>
          </div>

          {/* Interactive Demo */}
          {question.demoType && (
            <div className="mb-16">
              <h4 className="text-slate-500 font-black uppercase tracking-[0.2em] text-xs mb-6 text-center">Interactive Playground</h4>
              <InteractiveDemo type={question.demoType} />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Detailed Explanation */}
            <div className="space-y-6">
              <h4 className="text-purple-400 font-black uppercase tracking-[0.2em] text-xs flex items-center gap-3">
                <LucideIcons.BookOpen size={24} /> Technical Insight
              </h4>
              <p className="text-xl text-slate-300 leading-relaxed font-medium">
                {question.detailed}
              </p>
            </div>

            {/* Concrete Example */}
            <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/5 relative group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <LucideIcons.Lightbulb size={64} className="text-emerald-400" />
              </div>
              <h4 className="text-emerald-400 font-black uppercase tracking-[0.2em] text-xs mb-6 flex items-center gap-3">
                <LucideIcons.Zap size={24} /> Real World
              </h4>
              <p className="text-xl text-slate-100 leading-relaxed font-black italic">
                "{question.example}"
              </p>
            </div>
          </div>

          {/* Architecture Diagram */}
          {question.mermaidDiagram && (
            <div className="bg-slate-950 p-10 rounded-[3rem] border border-white/5 mb-16 shadow-inner text-center">
              <h4 className="text-indigo-400 font-black uppercase tracking-[0.2em] text-xs mb-10 flex justify-center items-center gap-3">
                <LucideIcons.Image size={24} /> Architecture Blueprint
              </h4>
              <div className="max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-white/10 p-4 bg-slate-900">
                <MermaidDiagram chart={question.mermaidDiagram} />
              </div>
            </div>
          )}

          {/* Code Snippet */}
          {question.codeSnippet && (
            <div className="bg-slate-950 border-2 border-slate-800 rounded-[3rem] overflow-hidden mb-16 shadow-2xl">
              <div className="bg-slate-900 px-8 py-5 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/40"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500/40"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500/40"></div>
                  </div>
                  <span className="text-slate-500 font-black uppercase tracking-widest text-[10px] ml-4">Implementation code</span>
                </div>
                <LucideIcons.Terminal size={20} className="text-slate-700" />
              </div>
              <pre className="p-10 overflow-x-auto text-blue-100 text-lg leading-relaxed font-mono custom-scrollbar">
                <code>{question.codeSnippet}</code>
              </pre>
              {question.codeExplanation && (
                <div className="bg-blue-600/5 border-t border-slate-800 p-8">
                  <p className="text-slate-400 text-base leading-relaxed">
                    <span className="text-blue-400 font-black uppercase tracking-widest text-xs mr-4">Breakdown</span> {question.codeExplanation}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* AI Tutor Chatbox */}
          <div className="mb-16">
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-xs mb-8 flex items-center justify-center gap-3">
              <LucideIcons.Sparkles size={20} className="text-pink-500" /> Need Clarity? Ask Mistral
            </h4>
            <AITutor contextTopic={question} />
          </div>

          {/* Actions */}
          <div className="flex justify-center pt-10 border-t border-white/5 mt-10">
            {!isCompleted ? (
              <button 
                onClick={onMarkComplete}
                className="group relative inline-flex items-center justify-center px-16 py-6 overflow-hidden font-black text-white transition-all duration-300 bg-emerald-600 rounded-full hover:bg-emerald-500 shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] active:scale-95"
              >
                <span className="relative flex items-center gap-3 text-xl tracking-tight">
                  Complete Module <LucideIcons.Check size={24} />
                </span>
              </button>
            ) : (
              <button 
                onClick={onNext}
                className="group relative inline-flex items-center justify-center px-16 py-6 overflow-hidden font-black text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-500 shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)] active:scale-95"
              >
                <span className="relative flex items-center gap-3 text-xl tracking-tight">
                  Next Protocol <LucideIcons.ArrowRight size={24} />
                </span>
              </button>
            )}
          </div>

        </div>
      </motion.div>
    </AnimatePresence>
  );
}
