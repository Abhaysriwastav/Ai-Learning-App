import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import confetti from 'canvas-confetti';

export default function KnowledgeQuiz({ quiz, onComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);

  if (!quiz || quiz.length === 0) return null;

  const currentQuestion = quiz[currentIdx];

  const handleOptionSelect = (idx) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(idx);
    const correct = idx === currentQuestion.answer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentIdx < quiz.length - 1) {
        setCurrentIdx(currentIdx + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
        if (score + (correct ? 1 : 0) === quiz.length) {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }
    }, 1500);
  };

  return (
    <div className="bg-slate-950 p-8 md:p-12 rounded-[3rem] border border-white/5 shadow-2xl mt-16 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      {!showResult ? (
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="relative z-10"
          >
            <div className="flex items-center justify-between mb-10">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-purple-400">Knowledge Checkpoint</span>
              <span className="text-white font-black text-xs bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                Question {currentIdx + 1} / {quiz.length}
              </span>
            </div>

            <h3 className="text-3xl md:text-4xl font-black text-white mb-10 leading-tight tracking-tighter">
              {currentQuestion.question}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentQuestion.options.map((opt, i) => {
                let statusClass = "bg-white/5 border-white/5 hover:border-white/20";
                if (selectedOption === i) {
                  statusClass = isCorrect ? "bg-emerald-500/20 border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.2)]" : "bg-red-500/20 border-red-500 shadow-[0_0_30px_rgba(239,68,68,0.2)]";
                } else if (selectedOption !== null && i === currentQuestion.answer) {
                  statusClass = "bg-emerald-500/10 border-emerald-500/40";
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleOptionSelect(i)}
                    className={`p-6 rounded-2xl border-2 text-left transition-all duration-300 font-bold text-lg relative overflow-hidden group ${statusClass}`}
                  >
                    <span className={`relative z-10 ${selectedOption === i ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                      {opt}
                    </span>
                    {selectedOption === i && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2">
                        {isCorrect ? <LucideIcons.CheckCircle size={24} className="text-emerald-500" /> : <LucideIcons.XCircle size={24} className="text-red-500" />}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10 relative z-10">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-purple-500/30">
            <LucideIcons.Trophy size={48} className="text-white" />
          </div>
          <h3 className="text-4xl font-black text-white mb-4">Module Proficiency</h3>
          <p className="text-xl text-slate-400 mb-10 font-medium">You scored <span className="text-white font-black">{score} out of {quiz.length}</span></p>
          
          <button 
            onClick={onComplete}
            className="bg-white text-slate-950 px-12 py-5 rounded-full font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl"
          >
            Claim Mastery Badge ➔
          </button>
        </motion.div>
      )}
    </div>
  );
}
