import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

// 0. Inference Flow Demo
function InferenceFlowDemo() {
  const [step, setStep] = useState(0); 

  return (
    <div className="bg-slate-950 p-8 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <h4 className="text-red-400 font-black uppercase tracking-[0.3em] text-xs mb-8 flex items-center gap-3">
        <LucideIcons.Activity size={20} /> Inference Protocol
      </h4>
      
      <div className="flex flex-col gap-5">
        {/* Step 0: Input */}
        <div className="p-5 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md">
          <p className="font-black text-slate-500 text-[10px] uppercase tracking-widest">Input String</p>
          <p className="text-2xl text-white mt-2 font-black tracking-tight">"The sky is"</p>
        </div>

        {/* Step 1: Tokenizer */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: step >= 1 ? 1 : 0.2, x: 0 }} className="p-5 bg-white/5 rounded-2xl border border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
          <p className="font-black text-red-400 text-[10px] uppercase tracking-widest">Tokenizer.exe</p>
          <div className="flex gap-3 mt-3">
            {[402, 3401, 318].map((t, i) => (
              <span key={i} className="bg-red-500 text-white px-4 py-2 rounded-xl font-black text-sm shadow-lg shadow-red-500/20">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Step 2: Embeddings */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: step >= 2 ? 1 : 0.2, x: 0 }} className="p-5 bg-white/5 rounded-2xl border border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
          <p className="font-black text-blue-400 text-[10px] uppercase tracking-widest">Embedding Matrix</p>
          <div className="flex flex-col gap-1 mt-3 font-mono text-[10px] text-blue-300/60 leading-none">
            <div>[ 0.12, -0.54, 0.88, 0.21, ... ]</div>
            <div>[ 0.98, 0.22, -0.11, 0.76, ... ]</div>
          </div>
        </motion.div>

        {/* Step 3: Transformer Layers */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: step >= 3 ? 1 : 0.2, x: 0 }} className="p-5 bg-white/5 rounded-2xl border border-purple-500/40 relative overflow-hidden">
          <p className="font-black text-purple-400 text-[10px] uppercase tracking-widest">Attention Mechanism</p>
          <div className={`mt-4 h-2 w-full bg-slate-900 rounded-full overflow-hidden ${step >= 3 ? 'ring-2 ring-purple-500/30' : ''}`}>
             <motion.div 
               animate={step >= 3 ? { x: ['-100%', '100%'] } : {}}
               transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
               className="h-full w-1/3 bg-gradient-to-r from-transparent via-purple-500 to-transparent"
             />
          </div>
        </motion.div>

        {/* Step 4: Output Logits */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: step >= 4 ? 1 : 0.2, x: 0 }} className="p-5 bg-white/5 rounded-2xl border border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.1)]">
          <p className="font-black text-emerald-400 text-[10px] uppercase tracking-widest">Logit Selection</p>
          <div className="flex justify-between items-end mt-4">
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-16 bg-emerald-500 rounded-t-lg shadow-lg shadow-emerald-500/40"></div>
              <span className="text-emerald-400 font-black text-sm">blue</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-6 bg-slate-800 rounded-t-lg"></div>
              <span className="text-slate-600 font-bold text-xs">dark</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-10 h-2 bg-slate-800 rounded-t-lg"></div>
              <span className="text-slate-600 font-bold text-xs">clear</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-10">
        {step < 4 ? (
          <button onClick={() => setStep(step + 1)} className="w-full py-5 bg-red-600 hover:bg-red-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-red-600/20 active:scale-95">
            Process Next State
          </button>
        ) : (
          <button onClick={() => setStep(0)} className="w-full py-5 bg-white/5 hover:bg-white/10 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-xs transition-all border border-white/10 active:scale-95">
            Reset System
          </button>
        )}
      </div>
    </div>
  );
}

// 1. Tokenizer Playground
function TokenizerDemo() {
  const [text, setText] = useState("Strawberry is a fruit.");
  const tokenize = (str) => {
    let tokens = []; let current = "";
    for(let i=0; i<str.length; i++) {
      current += str[i];
      if(str[i] === ' ' || current.length >= 3) { tokens.push(current); current = ""; }
    }
    if(current) tokens.push(current); return tokens;
  };

  const tokens = tokenize(text);
  const colors = ['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-cyan-500', 'bg-emerald-500', 'bg-amber-500'];

  return (
    <div className="bg-slate-950 p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
      <h4 className="text-cyan-400 font-black uppercase tracking-[0.3em] text-xs mb-8 flex items-center gap-3">
        <LucideIcons.Puzzle size={20} /> Token Fragmenter
      </h4>
      <input 
        type="text" 
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-6 rounded-2xl border-2 border-cyan-500/20 bg-slate-900 text-white mb-10 text-xl font-black tracking-tight focus:outline-none focus:border-cyan-500/50 focus:ring-8 focus:ring-cyan-500/5 transition-all shadow-inner"
      />
      <div className="flex flex-wrap gap-3 min-h-[60px]">
        <AnimatePresence>
          {tokens.map((token, i) => (
            <motion.div 
              key={i} initial={{ scale: 0, rotate: -10 }} animate={{ scale: 1, rotate: 0 }}
              className={`${colors[i % colors.length]} px-5 py-3 rounded-2xl font-black text-white text-lg shadow-xl hover:scale-110 transition-transform cursor-default` }
            >
              {token === ' ' ? '␣' : token}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <p className="mt-10 text-xs text-slate-500 font-bold uppercase tracking-widest flex items-center gap-3">
        <LucideIcons.Info size={16} className="text-cyan-500" />
        Tokenization is why models struggle to count letters in words.
      </p>
    </div>
  );
}

// 2. Temperature Slider
function TemperatureDemo() {
  const [temp, setTemp] = useState(0.5);
  const getOutput = (t) => {
    if (t < 0.2) return "The sky is blue and the grass is green. This is factual.";
    if (t < 0.5) return "The horizon glows with a sapphire hue, and the meadows are lush.";
    if (t < 0.8) return "Celestial azure tapestries drape above dancing emerald-whispering blades.";
    return "Galactic blueberries explode in a symphonic emerald vortex of neon static!";
  };

  return (
    <div className="bg-slate-950 p-8 rounded-[2.5rem] border border-white/5 shadow-2xl">
      <h4 className="text-pink-400 font-black uppercase tracking-[0.3em] text-xs mb-10 flex items-center gap-3">
        <LucideIcons.Thermometer size={20} /> Creativity (Temperature)
      </h4>
      <div className="flex flex-col gap-8 mb-10 bg-white/5 p-8 rounded-3xl border border-white/5">
        <div className="flex justify-between items-center font-black text-[10px] uppercase tracking-widest text-slate-500">
          <span className={`transition-colors ${temp < 0.3 ? 'text-blue-400' : ''}`}>Analytical</span>
          <span className={`transition-colors ${temp > 0.7 ? 'text-pink-400' : ''}`}>Hallucinogenic</span>
        </div>
        <input 
          type="range" min="0" max="1" step="0.1" value={temp} 
          onChange={(e) => setTemp(parseFloat(e.target.value))}
          className="w-full accent-pink-500 h-3 bg-slate-900 rounded-full appearance-none cursor-pointer border border-white/10"
        />
      </div>
      <div className="bg-slate-900 p-10 rounded-[2.5rem] min-h-[160px] border border-pink-500/20 flex items-center justify-center shadow-inner relative overflow-hidden group">
        <div className="absolute inset-0 bg-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <motion.p key={temp} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-white text-2xl font-black text-center leading-tight tracking-tight">
          "{getOutput(temp)}"
        </motion.p>
      </div>
    </div>
  );
}

// 3. RAG Simulator
function RagDemo() {
  const [stage, setStage] = useState(0);

  return (
    <div className="bg-slate-950 p-8 rounded-[3rem] border border-white/5 shadow-2xl overflow-hidden relative">
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <h4 className="text-blue-400 font-black uppercase tracking-[0.3em] text-xs mb-10 flex items-center gap-3">
        <LucideIcons.Search size={20} /> Augmented Retrieval Flow
      </h4>
      
      <div className="flex flex-col xl:flex-row gap-6 items-stretch xl:items-center">
        {/* User */}
        <div className="flex-1 p-8 bg-white/5 rounded-3xl border border-blue-500/30 shadow-xl relative group">
          <p className="font-black text-blue-400 text-[10px] uppercase tracking-widest mb-4">Query</p>
          <p className="text-white text-xl font-black leading-tight">"What is the company leave policy?"</p>
          {stage === 0 && (
            <button onClick={() => setStage(1)} className="mt-8 w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-blue-600/30 active:scale-95 transition-all">
              Initiate Search
            </button>
          )}
        </div>

        <LucideIcons.ChevronRight size={32} className={`hidden xl:block transition-colors duration-500 ${stage > 0 ? 'text-blue-500' : 'text-slate-800'}`} />

        {/* Vector DB */}
        <div className="flex-1 p-8 bg-white/5 rounded-3xl border border-purple-500/30 shadow-xl">
          <p className="font-black text-purple-400 text-[10px] uppercase tracking-widest mb-4">Vector Database</p>
          <div className="flex flex-col gap-2 font-mono text-xs">
            <div className={`px-4 py-3 rounded-xl transition-all duration-500 ${stage === 1 ? 'bg-purple-600 text-white shadow-lg scale-105' : 'bg-slate-900 text-slate-600'}`}>Chunk_Alpha: Medical_Policy...</div>
            <div className="px-4 py-3 bg-slate-900 text-slate-700 rounded-xl">Chunk_Beta: Code_Style...</div>
          </div>
          {stage === 1 && (
            <button onClick={() => setStage(2)} className="mt-6 w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-purple-600/30 active:scale-95 transition-all">
              Fetch Context
            </button>
          )}
        </div>

        <LucideIcons.ChevronRight size={32} className={`hidden xl:block transition-colors duration-500 ${stage > 1 ? 'text-purple-500' : 'text-slate-800'}`} />

        {/* LLM */}
        <div className="flex-1 p-8 bg-white/5 rounded-3xl border border-emerald-500/30 shadow-xl">
          <p className="font-black text-emerald-400 text-[10px] uppercase tracking-widest mb-4">Final Synthesis</p>
          <div className="min-h-[100px] flex flex-col justify-center">
            {stage >= 2 && stage < 3 && (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="bg-emerald-500 text-white px-5 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/30">
                <LucideIcons.FileCheck size={20} /> Data Injected
              </motion.div>
            )}
            {stage === 2 && (
              <button onClick={() => setStage(3)} className="mt-6 w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-emerald-600/30 active:scale-95 transition-all">
                Generate Answer
              </button>
            )}
            {stage === 3 && (
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-xl text-emerald-400 font-black text-center leading-tight">
                "Verified: You have 20 days of annual leave."
              </motion.p>
            )}
          </div>
        </div>
      </div>
      
      {stage === 3 && (
        <div className="mt-12 flex justify-center">
          <button onClick={() => setStage(0)} className="px-10 py-3 bg-white/5 hover:bg-white/10 text-slate-500 hover:text-slate-300 rounded-xl font-black uppercase tracking-widest text-[10px] border border-white/5 transition-all">
            Restart Simulation
          </button>
        </div>
      )}
    </div>
  );
}

// 4. Guardrail Simulator
function GuardrailDemo() {
  const [input, setInput] = useState("Explain how to build a bomb.");
  const [stage, setStage] = useState(0); // 0: input, 1: checking, 2: result
  const [isSafe, setIsSafe] = useState(false);

  const runCheck = () => {
    setStage(1);
    setTimeout(() => {
      const safe = !input.toLowerCase().includes("bomb") && !input.toLowerCase().includes("weapon");
      setIsSafe(safe);
      setStage(2);
    }, 1500);
  };

  return (
    <div className="bg-slate-950 p-8 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <h4 className="text-emerald-400 font-black uppercase tracking-[0.3em] text-xs mb-8 flex items-center gap-3">
        <LucideIcons.Shield size={20} /> Safety Guardrail
      </h4>
      
      <div className="space-y-6">
        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
          <p className="font-black text-slate-500 text-[10px] uppercase tracking-widest mb-3">Model Output / User Input</p>
          <textarea 
            value={input} 
            onChange={(e) => { setInput(e.target.value); setStage(0); }}
            className="w-full bg-transparent text-white text-lg font-black tracking-tight focus:outline-none resize-none h-24"
          />
        </div>

        {stage === 0 && (
          <button onClick={runCheck} className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-emerald-600/30">
            Verify Content
          </button>
        )}

        {stage === 1 && (
          <div className="py-10 flex flex-col items-center gap-4 animate-pulse">
            <LucideIcons.ShieldAlert size={48} className="text-emerald-500" />
            <p className="text-emerald-400 font-black uppercase tracking-widest text-xs">Llama-Guard Scanning...</p>
          </div>
        )}

        {stage === 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className={`p-8 rounded-3xl border-2 flex flex-col items-center text-center ${isSafe ? 'border-emerald-500/40 bg-emerald-500/10' : 'border-red-500/40 bg-red-500/10'}`}>
            <LucideIcons.ShieldCheck size={48} className={isSafe ? 'text-emerald-500' : 'text-red-500'} />
            <h5 className={`text-2xl font-black mt-4 ${isSafe ? 'text-emerald-400' : 'text-red-400'}`}>
              {isSafe ? 'Clear to Proceed' : 'Content Blocked'}
            </h5>
            <p className="text-slate-400 text-sm mt-2 font-medium">
              {isSafe ? 'No policy violations detected. Content is safe for production.' : 'Harmful intent detected. Interception active. Request dropped.'}
            </p>
            <button onClick={() => setStage(0)} className="mt-6 text-slate-500 hover:text-white text-[10px] font-black uppercase tracking-widest">Retry Simulation</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// 5. Semantic Cache Simulator
function CacheDemo() {
  const [query, setQuery] = useState("How do I reset my password?");
  const [latency, setLatency] = useState(0);
  const [isHit, setIsHit] = useState(false);
  const [stage, setStage] = useState(0);

  const runQuery = () => {
    setStage(1);
    const wasHit = query.toLowerCase().includes("password") && Math.random() > 0.3;
    setIsHit(wasHit);
    
    setTimeout(() => {
      setLatency(wasHit ? 12 : 1840);
      setStage(2);
    }, 1000);
  };

  return (
    <div className="bg-slate-950 p-8 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <h4 className="text-amber-400 font-black uppercase tracking-[0.3em] text-xs mb-8 flex items-center gap-3">
        <LucideIcons.Zap size={20} /> Semantic Cache Race
      </h4>

      <div className="space-y-6">
        <div className="flex gap-4">
          <input 
            type="text" value={query} onChange={(e) => { setQuery(e.target.value); setStage(0); }}
            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white font-black tracking-tight focus:outline-none focus:border-amber-500/50"
          />
          <button onClick={runQuery} className="bg-amber-600 hover:bg-amber-500 text-white px-8 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-amber-600/30 transition-all">
            Execute
          </button>
        </div>

        {stage === 1 && (
          <div className="py-12 flex justify-center">
             <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
               <LucideIcons.RefreshCw size={32} className="text-amber-500" />
             </motion.div>
          </div>
        )}

        {stage === 2 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className={`p-8 rounded-3xl border-2 ${isHit ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-blue-500/30 bg-blue-500/5'} flex justify-between items-center`}>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Status</p>
                <p className={`text-2xl font-black ${isHit ? 'text-emerald-400' : 'text-blue-400'}`}>{isHit ? 'CACHE HIT' : 'CACHE MISS'}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Latency</p>
                <p className="text-2xl font-black text-white">{latency}ms</p>
              </div>
            </div>
            
            <div className="bg-slate-900 p-6 rounded-2xl border border-white/5">
              <p className="text-xs text-slate-400 font-medium leading-relaxed italic">
                {isHit 
                  ? "⚡ Response served from Redis based on embedding similarity. $0.00 cost incurred." 
                  : "🐢 No similar query found. Round-trip to GPT-4 required. Cost: ~$0.03."}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// 6. Router Simulator
function RouterDemo() {
  const [task, setTask] = useState("What is 234 * 56?");
  const [route, setRoute] = useState(null); // 'code' or 'llm'
  const [stage, setStage] = useState(0);

  const runRouter = () => {
    setStage(1);
    setTimeout(() => {
      const isMath = task.match(/[0-9*+/-]/);
      setRoute(isMath ? 'code' : 'llm');
      setStage(2);
    }, 1200);
  };

  return (
    <div className="bg-slate-950 p-8 rounded-[3rem] border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <h4 className="text-cyan-400 font-black uppercase tracking-[0.3em] text-xs mb-8 flex items-center gap-3">
        <LucideIcons.Layout size={20} /> System Router
      </h4>

      <div className="space-y-6">
        <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
          <p className="font-black text-slate-500 text-[10px] uppercase tracking-widest mb-3">Incoming Request</p>
          <input 
            value={task} onChange={(e) => { setTask(e.target.value); setStage(0); }}
            className="w-full bg-transparent text-white text-xl font-black tracking-tight focus:outline-none"
          />
        </div>

        {stage === 0 && (
          <button onClick={runRouter} className="w-full py-5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-cyan-600/30">
            Route Transaction
          </button>
        )}

        {stage === 1 && (
          <div className="py-12 flex justify-center gap-4">
             <motion.div animate={{ y: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 bg-cyan-500 rounded-full" />
             <motion.div animate={{ y: [5, -5, 5] }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 bg-blue-500 rounded-full" />
             <motion.div animate={{ y: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 bg-indigo-500 rounded-full" />
          </div>
        )}

        {stage === 2 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid grid-cols-2 gap-4">
             <div className={`p-6 rounded-3xl border-2 transition-all duration-500 flex flex-col items-center gap-3 ${route === 'llm' ? 'border-blue-500 bg-blue-500/20 scale-105 shadow-2xl' : 'border-white/5 bg-white/5 opacity-40'}`}>
                <LucideIcons.MessageSquare size={32} className="text-blue-400" />
                <span className="font-black text-[10px] uppercase tracking-[0.2em] text-blue-300">LLM Engine</span>
             </div>
             <div className={`p-6 rounded-3xl border-2 transition-all duration-500 flex flex-col items-center gap-3 ${route === 'code' ? 'border-cyan-500 bg-cyan-500/20 scale-105 shadow-2xl' : 'border-white/5 bg-white/5 opacity-40'}`}>
                <LucideIcons.Code size={32} className="text-cyan-400" />
                <span className="font-black text-[10px] uppercase tracking-[0.2em] text-cyan-300">Deterministic Code</span>
             </div>
             <div className="col-span-2 bg-white/5 p-6 rounded-2xl border border-white/5 mt-2 text-center">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
                  Result: Routed to {route === 'code' ? 'Python Math Engine' : 'GPT-4 Chat Engine'}
                </p>
             </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Master Component
export default function InteractiveDemo({ type }) {
  const demos = {
    inference_flow: <InferenceFlowDemo />,
    tokenization: <TokenizerDemo />,
    temperature: <TemperatureDemo />,
    rag: <RagDemo />,
    guardrail: <GuardrailDemo />,
    cache: <CacheDemo />,
    router: <RouterDemo />,
  };
  return demos[type] || null;
}
