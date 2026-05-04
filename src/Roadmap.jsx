import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

const roadmapSteps = [
  {
    title: 'How LLMs Actually Work',
    desc: 'The foundation: Understand Transformers, the 3-step Training Pipeline, and Inference Flow.',
    icon: 'Cpu',
    color: '#3b82f6', // Blue
    glow: 'shadow-blue-500/40'
  },
  {
    title: 'LLM Fundamentals',
    desc: 'Deep dive into Tokenization, Embeddings, LoRA, and fine-tuning.',
    icon: 'Brain',
    color: '#a855f7', // Purple
    glow: 'shadow-purple-500/40'
  },
  {
    title: 'Prompting & Context',
    desc: 'Master Few-Shot and Structured Outputs to control the AI.',
    icon: 'MessageSquare',
    color: '#ec4899', // Pink
    glow: 'shadow-pink-500/40'
  },
  {
    title: 'RAG Systems',
    desc: 'Teach models to read your docs using Vector DBs and LangChain.',
    icon: 'Search',
    color: '#06b6d4', // Cyan
    glow: 'shadow-cyan-500/40'
  },
  {
    title: 'MLOps & LLMOps',
    desc: 'Monitor, test, and safely deploy your AI using Guardrails.',
    icon: 'Activity',
    color: '#10b981', // Emerald
    glow: 'shadow-emerald-500/40'
  },
  {
    title: 'Cost & Latency',
    desc: 'Optimize using Caching and Quantization to save time and money.',
    icon: 'Zap',
    color: '#f59e0b', // Amber
    glow: 'shadow-amber-500/40'
  },
  {
    title: 'System Design',
    desc: 'Design architectures that route requests between LLMs and Code.',
    icon: 'Layout',
    color: '#14b8a6', // Teal
    glow: 'shadow-teal-500/40'
  },
  {
    title: 'Agentic AI',
    desc: 'Master Reasoning Loops, ReAct patterns, and visual orchestration with n8n.',
    icon: 'Bot',
    color: '#6366f1', // Indigo
    glow: 'shadow-indigo-500/40'
  },
  {
    title: 'The Final Project',
    desc: 'Build a Multi-Agent Copilot to prove your skills and get hired!',
    icon: 'Rocket',
    color: '#f43f5e', // Rose
    glow: 'shadow-rose-500/40'
  }
];

export default function Roadmap() {
  return (
    <div className="glass-card rounded-[3rem] p-10 md:p-16 mt-20 relative overflow-hidden group">
      {/* Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none group-hover:bg-blue-600/20 transition-all duration-1000"></div>
      
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 text-white">
          The <span className="gradient-heading">Path</span> to Mastery
        </h2>
        <p className="text-xl text-slate-400 font-medium">Your 9-step journey to becoming a world-class AI Engineer.</p>
      </div>
      
      <div className="relative max-w-4xl mx-auto">
        {/* Animated Connecting Line */}
        <div className="absolute top-0 bottom-0 left-[31px] md:left-[39px] w-[2px] bg-white/5 rounded-full"></div>
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="absolute top-0 left-[31px] md:left-[39px] w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-rose-500 rounded-full"
        />

        <div className="space-y-16">
          {roadmapSteps.map((step, index) => {
            const Icon = LucideIcons[step.icon];
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, type: 'spring', stiffness: 50 }}
                className="flex gap-8 md:gap-12 relative z-10 group/step"
              >
                {/* Step Number & Icon */}
                <div className="relative shrink-0">
                  <div 
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center bg-slate-900 border border-white/10 shadow-2xl transition-all duration-500 group-hover/step:scale-110 group-hover/step:rotate-3 ${step.glow}`}
                  >
                    <Icon size={32} style={{ color: step.color }} className="transition-all duration-500 group-hover/step:scale-110" />
                  </div>
                  {/* Floating Number */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 rounded-lg bg-slate-950 border border-white/10 flex items-center justify-center text-xs font-black text-white shadow-xl">
                    0{index + 1}
                  </div>
                </div>

                {/* Content Card */}
                <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/5 p-8 md:p-10 rounded-[2rem] transition-all duration-500 group-hover/step:bg-white/10 group-hover/step:border-white/10 group-hover/step:-translate-y-2 group-hover/step:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                  <h3 
                    className="text-2xl md:text-3xl font-black mb-4 tracking-tight transition-all duration-500"
                    style={{ color: step.color }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-lg md:text-xl text-slate-300/80 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                  
                  <div className="mt-6 flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-[0.2em] group-hover/step:text-slate-300 transition-colors">
                    <span className="w-8 h-px bg-slate-700 group-hover/step:w-12 transition-all"></span>
                    Module Ready
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
