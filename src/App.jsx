import React, { useState, useEffect, Component } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import confetti from 'canvas-confetti';
import { categories, projectIdea, moduleQuizzes, glossary } from './data';
import CourseSidebar from './CourseSidebar';
import CoursePlayer from './CoursePlayer';
import Roadmap from './Roadmap';
import KnowledgeQuiz from './KnowledgeQuiz';
import MasterclassBook from './components/MasterclassBook';

// Error Boundary Component
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-10 text-center">
          <div className="w-24 h-24 bg-red-500/20 rounded-3xl flex items-center justify-center mb-8 border border-red-500/30">
            <LucideIcons.AlertTriangle size={48} className="text-red-500" />
          </div>
          <h1 className="text-4xl font-black text-white mb-4 tracking-tighter">Protocol Deviation Detected</h1>
          <p className="text-slate-400 max-w-md mx-auto mb-10 leading-relaxed">
            The neural interface encountered an unexpected exception. System state has been logged for review.
          </p>
          <div className="bg-black/40 p-6 rounded-2xl border border-white/5 mb-10 w-full max-w-2xl overflow-x-auto">
            <pre className="text-red-400 text-xs font-mono text-left">{this.state.error?.toString()}</pre>
          </div>
          <button 
            onClick={() => window.location.reload()}
            className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-full transition-all shadow-2xl shadow-blue-600/30"
          >
            Re-Initialize System ➔
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const allLessons = categories.flatMap(cat => cat.questions);
const totalLessons = allLessons.length;

export default function App() {
  const [courseStarted, setCourseStarted] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [activeLessonId, setActiveLessonId] = useState(allLessons[0].id);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [showQuiz, setShowQuiz] = useState(false);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [showGlossary, setShowGlossary] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);

  // Cursor Tracking for Glow
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('ai_course_progress');
    if (saved) {
      const parsed = JSON.parse(saved);
      setCompletedLessons(parsed);
      if (parsed.length > 0 && parsed.length < totalLessons) {
        const firstIncomplete = allLessons.find(l => !parsed.includes(l.id));
        if (firstIncomplete) setActiveLessonId(firstIncomplete.id);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ai_course_progress', JSON.stringify(completedLessons));
  }, [completedLessons]);

  const activeLesson = allLessons.find(l => l.id === activeLessonId);
  const isCompleted = completedLessons.includes(activeLessonId);
  const progressPercent = Math.round((completedLessons.length / totalLessons) * 100);

  const handleMarkComplete = () => {
    if (!isCompleted) {
      setCompletedLessons([...completedLessons, activeLessonId]);
      
      // Celebration!
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#a855f7', '#ec4899', '#10b981']
      });
    }
  };

  const handleNext = () => {
    if (!isCompleted) handleMarkComplete();
    
    const currentIndex = allLessons.findIndex(l => l.id === activeLessonId);
    
    // Check if this was the last lesson in a category
    const currentCategory = categories.find(cat => cat.questions.find(q => q.id === activeLessonId));
    const isLastInCategory = currentCategory.questions[currentCategory.questions.length - 1].id === activeLessonId;

    if (isLastInCategory && moduleQuizzes[currentCategory.id] && !completedLessons.includes(`${currentCategory.id}_quiz`)) {
      setActiveQuiz(moduleQuizzes[currentCategory.id]);
      setShowQuiz(true);
      return;
    }

    if (currentIndex < allLessons.length - 1) {
      setActiveLessonId(allLessons[currentIndex + 1].id);
      window.scrollTo(0,0);
    } else {
      // Big Finale Celebration
      const duration = 5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
      }, 250);
    }
  };

  if (!courseStarted) {
    return (
      <ErrorBoundary>
        <div className="min-h-screen relative font-sans cursor-none md:cursor-auto">
        {/* Cursor Glow */}
        <div 
          className="pointer-events-none fixed z-[9999] w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] transition-transform duration-100 ease-out"
          style={{ transform: `translate(${mousePos.x - 128}px, ${mousePos.y - 128}px)` }}
        ></div>

        <div className="mesh-gradient">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
          <div className="blob blob-4"></div>
        </div>

        <div className="relative z-10 overflow-y-auto px-4 py-16 md:py-24 md:px-8 text-center">
          <div className="glass-card rounded-[3rem] p-10 md:p-20 max-w-5xl mx-auto mb-20 group hover:shadow-[0_0_80px_rgba(59,130,246,0.15)] transition-shadow duration-1000">
            <div className="inline-block px-6 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-sm tracking-[0.2em] uppercase mb-8">
              The Future of Learning is Here
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none tracking-tighter">
              <span className="gradient-heading">AI Engineer</span><br />
              <span className="text-white">Masterclass</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300/80 mb-14 max-w-3xl mx-auto leading-relaxed">
              Master the technical architecture of <span className="text-white font-bold">LLMs</span>, 
              build powerful <span className="text-white font-bold">RAG systems</span>, and design the 
              next generation of AI infrastructure.
            </p>
            
            <div className="bg-black/20 p-8 rounded-3xl mb-14 border border-white/5 backdrop-blur-md">
              <div className="flex justify-between mb-4 text-slate-400 font-bold text-sm uppercase tracking-widest">
                <span className="flex items-center gap-2 text-glow"><LucideIcons.Trophy size={16} className="text-amber-400"/> Academy Rank</span>
                <span>{completedLessons.length} / {totalLessons} Modules ({progressPercent}%)</span>
              </div>
              <div className="w-full h-5 bg-black/40 rounded-full overflow-hidden p-1 shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out shadow-[0_0_20px_rgba(168,85,247,0.5)]" 
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>

            <button 
              onClick={() => setCourseStarted(true)}
              className="group relative inline-flex items-center justify-center px-16 py-8 overflow-hidden font-black text-white transition-all duration-300 bg-blue-600 rounded-full hover:bg-blue-500 shadow-[0_20px_50px_-10px_rgba(59,130,246,0.5)] active:scale-95"
            >
              <span className="relative flex items-center gap-4 text-2xl tracking-tighter">
                {completedLessons.length > 0 ? 'Resume Your Journey ➔' : 'Start the Revolution 🚀'}
              </span>
            </button>
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            <Roadmap />
          </div>
          
          <div className="mt-24 pb-24 relative z-10">
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setTimeout(() => setCourseStarted(true), 500);
              }}
              className="bg-white text-slate-950 px-16 py-6 rounded-full text-2xl font-black shadow-[0_0_50px_rgba(255,255,255,0.2)] hover:shadow-[0_0_80px_rgba(255,255,255,0.4)] transition-all hover:scale-105 active:scale-95"
            >
              Ready to Build? Let's Go ➔
            </button>
          </div>
        </div>
      </div>
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen relative font-sans flex flex-col overflow-hidden">
      {/* Cursor Glow */}
      <div 
        className="pointer-events-none fixed z-[9999] w-48 h-48 bg-blue-500/10 rounded-full blur-[60px] transition-transform duration-75 ease-out"
        style={{ transform: `translate(${mousePos.x - 96}px, ${mousePos.y - 96}px)` }}
      ></div>

      <div className="mesh-gradient">
        <div className="blob blob-1"></div>
        <div className="blob blob-4"></div>
      </div>

      {/* Top Navbar */}
      <div className="h-20 bg-slate-950/40 backdrop-blur-2xl border-b border-white/5 flex items-center px-10 fixed top-0 left-0 right-0 z-50">
        <button 
          onClick={() => setCourseStarted(false)}
          className="flex items-center gap-3 text-slate-400 hover:text-white transition-all font-bold group bg-white/5 px-5 py-2.5 rounded-xl border border-white/5 hover:bg-white/10"
        >
          <LucideIcons.LayoutGrid size={20} className="group-hover:rotate-90 transition-transform duration-500" /> 
          Dashboard
        </button>
        
        <div className="flex-1 flex justify-center items-center gap-10">
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] mb-1">Module Progress</span>
            <div className="flex items-center gap-4">
              <div className="w-64 md:w-96 h-2 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <span className="text-white font-black text-sm tabular-nums">{progressPercent}%</span>
            </div>
          </div>
        </div>

        <div className="w-[180px] flex justify-end gap-3">
          <button 
            onClick={() => setIsBookOpen(true)}
            className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 hover:bg-blue-600/20 transition-all text-blue-400 hover:text-blue-300"
            title="Full Masterclass Book"
          >
            <LucideIcons.BookOpen size={20} />
          </button>
          <button 
            onClick={() => setShowGlossary(true)}
            className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 hover:bg-white/10 transition-all text-slate-400 hover:text-white"
            title="Glossary"
          >
            <LucideIcons.Book size={20} />
          </button>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center border-2 border-white/20 shadow-lg shadow-pink-500/20 cursor-pointer hover:scale-110 transition-transform">
            <LucideIcons.User size={20} className="text-white" />
          </div>
        </div>
      </div>

      {/* Main Course Layout */}
      <div className="flex mt-20 h-[calc(100vh-80px)]">
        <CourseSidebar 
          categories={categories} 
          completedLessons={completedLessons}
          activeLessonId={activeLessonId}
          onSelectLesson={setActiveLessonId}
        />
        
        <div className="flex-1 overflow-y-auto p-6 md:p-12 relative custom-scrollbar">
          {showQuiz ? (
            <div className="max-w-4xl mx-auto py-12">
              <KnowledgeQuiz 
                quiz={activeQuiz} 
                onComplete={() => {
                  setShowQuiz(false);
                  const currentIndex = allLessons.findIndex(l => l.id === activeLessonId);
                  if (currentIndex < allLessons.length - 1) {
                    setActiveLessonId(allLessons[currentIndex + 1].id);
                    window.scrollTo(0,0);
                  }
                }} 
              />
            </div>
          ) : (
            <CoursePlayer 
              question={activeLesson}
              isCompleted={isCompleted}
              onMarkComplete={handleMarkComplete}
              onNext={handleNext}
            />
          )}

          {/* Masterclass Book */}
      <AnimatePresence>
        {isBookOpen && (
          <MasterclassBook 
            isOpen={isBookOpen} 
            onClose={() => setIsBookOpen(false)} 
          />
        )}
      </AnimatePresence>

      {/* Glossary Modal */}
          <AnimatePresence>
            {showGlossary && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12">
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  onClick={() => setShowGlossary(false)}
                  className="absolute inset-0 bg-black/80 backdrop-blur-md"
                />
                <motion.div 
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  className="relative bg-slate-950 border border-white/10 rounded-[3rem] w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col shadow-2xl"
                >
                  <div className="p-8 border-b border-white/5 flex items-center justify-between bg-blue-600/5">
                    <h3 className="text-3xl font-black text-white flex items-center gap-4">
                      <LucideIcons.BookOpen className="text-blue-500" /> Vocabulary Vault
                    </h3>
                    <button onClick={() => setShowGlossary(false)} className="p-4 hover:bg-white/5 rounded-2xl transition-all">
                      <LucideIcons.X size={24} className="text-slate-400" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {glossary.map((item, idx) => (
                        <div key={idx} className="p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-blue-500/30 transition-all group">
                          <h4 className="text-blue-400 font-black uppercase tracking-widest text-xs mb-3 group-hover:text-blue-300">{item.term}</h4>
                          <p className="text-slate-300 font-medium leading-relaxed">{item.definition}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Project Idea (End of course) */}
          {activeLessonId === allLessons[allLessons.length - 1].id && isCompleted && (
            <div className="max-w-4xl mx-auto mt-24 mb-16 p-12 glass-card rounded-[3rem] relative overflow-hidden text-center group">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600"></div>
              <h2 className="text-5xl font-black mb-6 tracking-tighter text-white">
                Certification <span className="gradient-heading">Unlocked</span>
              </h2>
              <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                You've mastered the theory and the code. Now, it's time to build your portfolio piece.
              </p>
              
              <div className="bg-slate-950/60 p-10 rounded-[2rem] border border-white/5 shadow-inner group-hover:border-white/10 transition-colors">
                <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 mb-6 shadow-lg shadow-blue-500/30 animate-bounce">
                  <LucideIcons.Rocket size={32} className="text-white" />
                </div>
                <h4 className="text-3xl font-black mb-4 text-white uppercase tracking-tight">{projectIdea.title}</h4>
                <p className="text-xl text-slate-300/80 mb-8 leading-relaxed max-w-xl mx-auto">{projectIdea.description}</p>
                <div className="flex gap-4 justify-center flex-wrap">
                  {projectIdea.features.map((feature, i) => (
                    <span key={i} className="bg-white/5 text-cyan-300 px-6 py-3 rounded-2xl border border-white/5 text-sm font-black tracking-widest uppercase">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </ErrorBoundary>
  );
}
