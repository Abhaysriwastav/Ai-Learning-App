import React, { useEffect, useRef, useId, useState } from 'react';
import mermaid from 'mermaid';

// Initialize mermaid once outside the component
try {
  mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    securityLevel: 'loose',
    fontFamily: 'Inter, system-ui, sans-serif',
    themeVariables: {
      primaryColor: '#60a5fa',
      primaryTextColor: '#f8fafc',
      primaryBorderColor: '#3b82f6',
      lineColor: '#94a3b8',
      secondaryColor: '#1e293b',
      tertiaryColor: '#0f172a',
      mainBkg: '#1e293b',
      nodeBorder: '#3b82f6',
      clusterBkg: '#0f172a',
      titleColor: '#60a5fa',
      edgeLabelBackground: '#0f172a',
      nodeTextColor: '#f8fafc',
    }
  });
} catch (e) {
  console.error("Mermaid initialization failed", e);
}

export default function MermaidDiagram({ chart }) {
  const containerRef = useRef(null);
  const internalId = useId();
  const safeId = internalId.replace(/[^a-zA-Z0-9]/g, '');
  const [error, setError] = useState(null);
  const [isRendering, setIsRendering] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const renderDiagram = async () => {
      if (!chart) return;
      
      try {
        setIsRendering(true);
        setError(null);

        // Give React a moment to ensure containerRef.current is attached
        await new Promise(resolve => setTimeout(resolve, 100));
        
        if (!isMounted || !containerRef.current) return;

        const renderId = `mermaid-svg-${safeId}`;
        
        // Clear previous content
        containerRef.current.innerHTML = '';
        
        // Attempt rendering
        const { svg } = await mermaid.render(renderId, chart);
        
        if (isMounted && containerRef.current) {
          containerRef.current.innerHTML = svg;
          const svgElement = containerRef.current.querySelector('svg');
          if (svgElement) {
            svgElement.style.maxWidth = '100%';
            svgElement.style.height = 'auto';
            svgElement.style.display = 'block';
            svgElement.style.margin = 'auto';
          }
        }
      } catch (err) {
        console.error('Mermaid render failure:', err);
        if (isMounted) {
          setError(err.message || "Failed to render architectural diagram.");
        }
      } finally {
        if (isMounted) setIsRendering(false);
      }
    };

    renderDiagram();

    return () => {
      isMounted = false;
    };
  }, [chart, safeId]);

  if (error) {
    return (
      <div className="p-8 bg-slate-900 border border-red-500/30 rounded-3xl text-center">
        <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-red-500 font-bold text-xl">!</span>
        </div>
        <h4 className="text-red-400 font-bold text-sm uppercase tracking-widest mb-2">Diagram Error</h4>
        <p className="text-slate-400 text-xs font-mono break-words max-w-md mx-auto opacity-60">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-[300px] flex items-center justify-center">
      {isRendering && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 z-10 bg-slate-950/20 backdrop-blur-sm rounded-3xl">
          <div className="w-8 h-8 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
          <span className="text-[10px] text-blue-400/60 uppercase tracking-[0.4em] font-black animate-pulse">
            Rendering Architecture...
          </span>
        </div>
      )}
      <div 
        className={`w-full transition-opacity duration-500 ${isRendering ? 'opacity-0' : 'opacity-100'}`} 
        ref={containerRef}
      />
    </div>
  );
}
