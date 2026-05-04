import React from 'react';
import { motion } from 'framer-motion';
import { Book, Download, ChevronLeft, ChevronRight, X, Cpu, Database, Zap, Bot, Layout, Shield, Brain, Terminal, Image as ImageIcon } from 'lucide-react';
import { bookContent } from '../bookData';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType, Table, TableRow, TableCell, Footer, PageNumber, PageBreak } from 'docx';
import { saveAs } from 'file-saver';
import Mermaid from '../MermaidDiagram';

const COLORS = {
  primary: "1A3A6B",
  accent: "2980B9",
  light: "EEF4FB",
  white: "FFFFFF",
  head_bg: "1A3A6B",
  row_alt: "F5F9FF",
};

const MasterclassBook = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = async () => {
    // Basic docx generation (images excluded for now as they require async fetching/conversion)
    const sections = [
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: bookContent.cover.title, bold: true, size: 72, color: COLORS.primary })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: bookContent.cover.subtitle, bold: true, size: 72, color: COLORS.accent })] }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: bookContent.cover.tagline, size: 30, italics: true, color: "555555" })] }),
      new Paragraph({ children: [new PageBreak()] }),
      
      new Paragraph({ text: bookContent.intro.title, heading: HeadingLevel.HEADING_1 }),
      ...bookContent.intro.text.map(t => new Paragraph({ text: t, spacing: { after: 200 } })),
      
      ...bookContent.modules.flatMap(m => [
        new Paragraph({ children: [new PageBreak()] }),
        new Paragraph({ text: m.title, heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: `[Image Placeholder: ${m.caption}]`, italics: true, alignment: AlignmentType.CENTER }),
        ...m.sections.flatMap(s => [
          new Paragraph({ text: s.title, heading: HeadingLevel.HEADING_2 }),
          s.content ? new Paragraph({ text: s.content, spacing: { after: 120 } }) : null,
          s.table ? new Table({
             rows: [
               new TableRow({ children: s.table.headers.map(h => new TableCell({ children: [new Paragraph({ text: h, bold: true })] })) }),
               ...s.table.rows.map(row => new TableRow({ children: row.map(cell => new TableCell({ children: [new Paragraph({ text: cell })] })) }))
             ]
          }) : null
        ].filter(Boolean))
      ])
    ];

    const doc = new Document({
      sections: [{
        footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "AI Engineer Masterclass | Page " }), new PageNumber()] })] }) },
        children: sections
      }]
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, "AI_Engineer_Masterclass_Book.docx");
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl flex flex-col items-center overflow-hidden"
    >
      {/* Header */}
      <div className="w-full p-4 flex items-center justify-between border-b border-white/10 bg-slate-900/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
            <Book size={20} />
          </div>
          <div>
            <h2 className="text-white font-bold tracking-tight">The AI Engineer Masterclass</h2>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">Visual Edition</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all text-sm font-semibold shadow-lg shadow-blue-500/20"
          >
            <Download size={16} />
            Download DOCX
          </button>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>
      </div>

      {/* Book Container */}
      <div className="flex-1 w-full max-w-4xl overflow-y-auto px-8 py-12 scroll-smooth custom-scrollbar bg-slate-950/30">
        {/* Cover Section */}
        <section className="min-h-[70vh] flex flex-col items-center justify-center text-center mb-24 border-b border-white/5 pb-24">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-7xl font-black text-white mb-2 tracking-tighter">
              {bookContent.cover.title}
            </h1>
            <h2 className="text-6xl font-black text-blue-500 mb-8 tracking-tighter">
              {bookContent.cover.subtitle}
            </h2>
            <p className="text-xl text-slate-400 font-light italic mb-12 max-w-xl mx-auto leading-relaxed">
              {bookContent.cover.tagline}
            </p>
            <div className="inline-block px-6 py-2 border-t border-blue-500/30 text-slate-500 tracking-widest uppercase text-sm font-semibold">
              {bookContent.cover.edition}
            </div>
          </motion.div>
        </section>

        {/* Intro */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-blue-500 pl-4">
            {bookContent.intro.title}
          </h2>
          <div className="space-y-6 text-slate-300 leading-relaxed text-lg font-light">
            {bookContent.intro.text.map((t, i) => <p key={i}>{t}</p>)}
          </div>
          <div className="mt-12 bg-slate-900/50 border border-white/10 rounded-2xl p-8 shadow-2xl">
            <h3 className="text-blue-400 font-bold mb-4 flex items-center gap-2 uppercase tracking-wider text-sm">
              <Zap size={16} /> Key Learning Path
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bookContent.intro.learnings.map((l, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-400 text-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                  {l}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Modules */}
        {bookContent.modules.map((m) => (
          <section key={m.id} className="mb-24">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-5xl font-black text-blue-500/20">0{m.id}</span>
              <h2 className="text-4xl font-bold text-white tracking-tight">{m.title}</h2>
            </div>

            {m.image && (
              <div className="mb-12 group">
                <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-500/5 mb-4">
                  <img 
                    src={m.image} 
                    alt={m.title} 
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-8">
                    <div className="flex items-center gap-2 text-white/50 text-[10px] uppercase tracking-[0.3em] font-bold">
                      <ImageIcon size={12} /> Architectural Visualization
                    </div>
                  </div>
                </div>
                <p className="text-center text-slate-500 text-xs italic font-medium">
                  {m.caption}
                </p>
              </div>
            )}
            
            <div className="space-y-16">
              {m.sections.map((s, idx) => (
                <div key={idx} className="group">
                  <h3 className="text-2xl font-bold text-blue-400 mb-6 flex items-center gap-3">
                    {s.title}
                  </h3>
                  <div className="text-slate-300 leading-relaxed font-light mb-8 text-lg">
                    {s.content}
                  </div>
                  
                  {s.diagram && (
                    <div className="my-10 p-12 bg-slate-900/80 border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative">
                       <div className="mb-8 flex items-center gap-3 text-blue-400/60 text-[10px] uppercase tracking-[0.5em] font-black border-b border-white/10 pb-5">
                         <Layout size={14} className="text-blue-500" /> System Architecture Blueprint
                       </div>
                       <div className="mermaid-container flex justify-center w-full min-h-[300px]">
                         <Mermaid chart={s.diagram} />
                       </div>
                    </div>
                  )}

                  {s.formula && (
                    <div className="bg-blue-500/5 border-l-4 border-blue-500 rounded-r-xl p-8 font-mono text-lg text-blue-300 shadow-xl mb-8">
                       <div className="text-[10px] text-blue-500/50 uppercase tracking-[0.3em] mb-4 font-bold">Mathematical Core</div>
                       {s.formula}
                    </div>
                  )}

                  {s.table && (
                    <div className="overflow-x-auto rounded-2xl border border-white/10 my-10 shadow-2xl">
                      <table className="w-full text-sm text-left">
                        <thead className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                          <tr>
                            {s.table.headers.map((h, i) => <th key={i} className="px-8 py-5">{h}</th>)}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 bg-slate-950/20">
                          {s.table.rows.map((row, ri) => (
                            <tr key={ri} className="hover:bg-white/5 transition-colors">
                              {row.map((cell, ci) => <td key={ci} className="px-8 py-5 text-slate-400 font-light leading-relaxed">{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {s.subsections && (
                    <div className="mt-12 space-y-12 pl-8 border-l border-white/10">
                      {s.subsections.map((sub, sidx) => (
                        <div key={sidx}>
                          <h4 className="text-xl font-bold text-slate-100 mb-3">{sub.title}</h4>
                          <p className="text-slate-400 font-light leading-relaxed mb-6">{sub.content}</p>
                          {sub.formula && (
                            <div className="bg-slate-900 border border-white/10 rounded-xl p-5 font-mono text-sm text-blue-400 shadow-lg">
                              {sub.formula}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Glossary */}
        <section className="mb-24 pt-24 border-t border-white/5">
          <h2 className="text-3xl font-bold text-white mb-12 border-l-4 border-blue-500 pl-4 uppercase tracking-widest">Full Glossary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
            {bookContent.glossary.map((item, i) => (
              <div key={i} className="flex flex-col gap-2 group p-4 rounded-2xl hover:bg-white/5 transition-all">
                <span className="text-blue-400 font-black text-xs uppercase tracking-widest group-hover:text-blue-300 transition-colors">{item.term}</span>
                <span className="text-slate-400 font-light text-sm leading-relaxed">{item.def}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center py-24 border-t border-white/5">
          <div className="w-12 h-1 bg-blue-500 mx-auto mb-8 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
          <p className="text-slate-600 text-sm font-light italic max-w-md mx-auto leading-relaxed">
            Congratulations on completing the Visual Masterclass. 
            The journey of an AI Engineer is one of continuous evolution.
          </p>
        </footer>
      </div>
    </motion.div>
  );
};

export default MasterclassBook;
