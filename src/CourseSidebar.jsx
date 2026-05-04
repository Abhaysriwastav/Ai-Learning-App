import React, { useState } from 'react';
import * as LucideIcons from 'lucide-react';

export default function CourseSidebar({ categories, completedLessons, activeLessonId, onSelectLesson }) {
  const [search, setSearch] = useState('');

  const filteredCategories = categories.map(cat => ({
    ...cat,
    questions: cat.questions.filter(q => 
      q.q.toLowerCase().includes(search.toLowerCase()) || 
      q.detailed?.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(cat => cat.questions.length > 0);

  return (
    <div className="w-[340px] h-full overflow-y-auto bg-slate-950/40 backdrop-blur-3xl border-r border-white/5 p-8 flex flex-col gap-8 shrink-0 custom-scrollbar">
      {/* Search Bar */}
      <div className="relative group">
        <LucideIcons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors" size={18} />
        <input 
          type="text"
          placeholder="Search curriculum..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white/5 border border-white/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/5 transition-all shadow-inner"
        />
      </div>

      <div>
        <h3 className="text-white text-[10px] font-black uppercase tracking-[0.4em] mb-8 opacity-40">Academy Protocol</h3>
        
        <div className="space-y-14">
          {(search ? filteredCategories : categories).map((cat, i) => {
            const CatIcon = LucideIcons[cat.icon];
            const catCompleted = cat.questions.filter(q => completedLessons.includes(q.id)).length;
            const catTotal = cat.questions.length;
            const catProgress = Math.round((catCompleted / catTotal) * 100);
            
            return (
              <div key={cat.id} className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-[0.2em]">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center border border-white/10 shadow-lg">
                      <CatIcon size={16} className="text-blue-400" />
                    </div>
                    <span className="opacity-80 leading-tight">Module 0{i + 1}<br/><span className="text-white text-[11px] tracking-tight">{cat.title}</span></span>
                  </div>
                  {catProgress > 0 && (
                    <div className="text-[10px] font-black text-blue-500 bg-blue-500/10 px-2 py-1 rounded-lg border border-blue-500/20">
                      {catProgress}%
                    </div>
                  )}
                </div>
                
                <div className="flex flex-col gap-1.5 pl-2">
                  {cat.questions.map((q) => {
                    const isActive = activeLessonId === q.id;
                    const isCompleted = completedLessons.includes(q.id);
                    
                    return (
                      <button
                        key={q.id}
                        onClick={() => onSelectLesson(q.id)}
                        className={`
                          flex items-center gap-4 p-3.5 rounded-xl text-left transition-all duration-300 group relative
                          ${isActive 
                            ? 'bg-blue-600/20 text-white shadow-[0_0_30px_rgba(59,130,246,0.15)] border border-blue-500/20' 
                            : 'text-slate-500 hover:text-slate-200 hover:bg-white/5 border border-transparent'}
                        `}
                      >
                        {isActive && (
                          <div className="absolute left-[-2px] w-1 h-8 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,1)]" />
                        )}
                        
                        <div className={`shrink-0 transition-colors ${isCompleted ? 'text-emerald-500' : (isActive ? 'text-blue-400' : 'text-slate-800 group-hover:text-slate-500')}`}>
                          {isCompleted ? <LucideIcons.CheckCircle size={18} /> : <LucideIcons.Circle size={18} />}
                        </div>
                        <span className={`text-[13px] font-bold leading-tight tracking-tight ${isActive ? 'text-white' : 'text-inherit'}`}>
                          {q.q}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
