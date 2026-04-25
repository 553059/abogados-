import React from "react";
import { FileText, Sparkles, Download, ArrowRight, Shield, Target, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { GazetteEntry } from "@/types";

interface DetailPanelProps {
  entry: GazetteEntry | null;
  opinion: string;
  loadingOpinion: boolean;
  loadingExport: boolean;
  highlightTerms?: string[];
  onRequestOpinion: (id: string) => void;
  onQuickFollow: (tipo: 'persona' | 'expediente' | 'juzgado', valor: string) => void;
  onSendToAnalysis: (entry: GazetteEntry) => void;
  onExportEntryPdf: (id: string) => void;
}

export default function DetailPanel({
  entry,
  opinion,
  loadingOpinion,
  loadingExport,
  highlightTerms = [],
  onRequestOpinion,
  onQuickFollow,
  onSendToAnalysis,
  onExportEntryPdf,
}: DetailPanelProps) {
  const renderHighlightedContent = (text: string) => {
    if (!highlightTerms.length) return text;

    // Filter out empty or very short terms to avoid issues
    const validTerms = highlightTerms.filter(t => t && t.length > 2);
    if (!validTerms.length) return text;

    // Create a regex to find matches
    const pattern = new RegExp(`(${validTerms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    const parts = text.split(pattern);

    return parts.map((part, i) => 
      pattern.test(part) ? (
        <mark key={i} className="bg-[var(--accent-gold)]/30 text-[var(--ink-primary)] px-0.5 rounded-sm font-bold border-b border-[var(--accent-gold)]">
          {part}
        </mark>
      ) : part
    );
  };

  if (!entry) {
    return (
      <div className="legal-card bg-white p-6 md:p-12 flex flex-col items-center justify-center text-center opacity-40">
        <Target className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-6 stroke-1 text-[var(--ink-muted)]" />
        <h3 className="text-lg md:text-xl italic font-serif mb-2 text-[var(--ink-primary)]">Inspección de Registro</h3>
        <p className="text-[10px] md:text-xs uppercase tracking-widest leading-relaxed max-w-xs px-4">Seleccione una publicación del radar o de los resultados para iniciar el análisis oficial.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-in fade-in duration-500">
      {/* Official Data Card */}
      <section className="legal-card bg-white overflow-hidden">
        <div className="p-6 md:p-8 border-b border-[var(--border-light)] flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0">
          <div className="flex-1 w-full overflow-hidden">
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[var(--accent-gold)] mb-2 block">Dato Oficial de Yucatán</span>
            <h3 className="text-xl md:text-3xl italic leading-[1.1] mb-4 lowercase first-letter:uppercase break-words">{entry.titulo}</h3>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 text-[10px] font-bold uppercase tracking-widest text-[var(--ink-secondary)]">
               <span className="flex items-center gap-1.5"><Shield className="w-3 h-3 text-[var(--accent-gold)] shrink-0" /> <span className="truncate">Exp. {entry.expediente}</span></span>
               <span className="truncate sm:w-auto w-full">• {entry.juzgado}</span>
               <span>• {entry.fecha_publicacion}</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 shrink-0 md:ml-4 w-full md:w-auto">
            <button 
              onClick={() => onExportEntryPdf(entry.id)}
              disabled={loadingExport}
              className="w-full md:w-auto p-3 border border-[var(--border-strong)] hover:bg-slate-50 transition-all flex items-center justify-center gap-2 group text-[10px] uppercase font-bold tracking-widest text-[var(--ink-primary)] md:text-transparent"
            >
              <Download className={cn("w-4 h-4 md:text-[var(--ink-primary)]", loadingExport ? "animate-bounce" : "group-hover:translate-y-0.5 transition-transform")} />
              <span className="md:hidden">Exportar PDF</span>
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8 bg-[var(--bg-secondary)]/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8 text-xs">
            <div className="space-y-4 text-left">
               <div>
                 <label className="text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)] mb-1 block">Involucrados / Partes</label>
                 <p className="font-bold text-[var(--ink-primary)] lowercase">{entry.partes?.join(', ') || 'No identificadas'}</p>
                 {entry.partes?.[0] && (
                   <button 
                    onClick={() => onQuickFollow('persona', entry.partes![0])}
                    className="mt-2 px-2 py-1 bg-[var(--accent-gold)]/10 text-[9px] font-bold text-[var(--accent-gold)] uppercase tracking-tighter hover:bg-[var(--accent-gold)] hover:text-[var(--ink-primary)] transition-all flex items-center gap-1 rounded-sm w-fit"
                   >
                     <Plus className="w-2.5 h-2.5 shrink-0" /> Seguir Persona
                   </button>
                 )}
              </div>
            </div>
            <div className="space-y-4 md:text-right flex flex-col items-start md:items-end border-t md:border-t-0 border-[var(--border-light)] md:border-transparent pt-4 md:pt-0 mt-2 md:mt-0">
               <div className="flex flex-col items-start md:items-end w-full">
                 <label className="text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)] mb-1 block">Tipo de Acto</label>
                 <span className="bg-[var(--ink-primary)] text-white px-2 py-0.5 font-bold uppercase tracking-widest text-[9px] whitespace-normal break-words max-w-full text-center md:text-right">{entry.tipo}</span>
               </div>
               <button 
                onClick={() => onQuickFollow('expediente', entry.expediente)}
                className="px-2 py-1 bg-[var(--accent-gold)]/10 text-[9px] font-bold text-[var(--accent-gold)] uppercase tracking-tighter hover:bg-[var(--accent-gold)] hover:text-[var(--ink-primary)] transition-all flex items-center gap-1 justify-center md:justify-end rounded-sm w-full md:w-auto"
               >
                 <Plus className="w-2.5 h-2.5 shrink-0" /> Monitorear Expediente
               </button>
            </div>
          </div>

          <div className="bg-white p-6 border border-[var(--border-light)] shadow-inner">
             <h4 className="text-[10px] uppercase font-bold tracking-[0.2em] mb-4 text-[var(--ink-muted)] flex items-center gap-2">
               <FileText className="w-3.5 h-3.5" /> Extracto del Boletín
             </h4>
             <p className="text-sm font-serif leading-relaxed text-[var(--ink-secondary)] italic break-words">
               "{renderHighlightedContent(entry.contenido)}"
             </p>
          </div>
        </div>
      </section>

      {/* AI Criterion Panel */}
      <section className="legal-card border-none overflow-hidden relative isolate">
        <div className="absolute inset-0 bg-[var(--ink-primary)] -z-10" />
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] -z-10" />
        <div className="absolute top-0 right-0 p-6 md:p-12 opacity-10 -z-5 animate-pulse">
           <Sparkles className="w-24 h-24 md:w-48 md:h-48 text-[var(--accent-gold)] stroke-1" />
        </div>

        <div className="p-6 md:p-8 flex flex-col md:flex-row items-stretch md:items-center justify-between border-b border-white/10 gap-4 md:gap-0">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="w-2 h-2 rounded-full bg-[var(--accent-gold)]" />
              <h3 className="text-sm font-bold uppercase tracking-[0.3em] font-mono text-white">Sugerencia de Criterio IA</h3>
            </div>
            <p className="text-[9px] text-white/40 uppercase tracking-tighter font-bold">Interpretación Jurídica Dinámica • Beta 1.2</p>
          </div>
          
          <button 
            onClick={() => onRequestOpinion(entry.id)}
            disabled={loadingOpinion || !!opinion}
            className={cn(
              "px-6 py-3 md:py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 rounded-none w-full md:w-auto",
              opinion 
                ? "bg-[var(--accent-gold)]/20 text-[var(--accent-gold)] border border-[var(--accent-gold)]/30 cursor-default"
                : "bg-[var(--accent-gold)] text-[var(--ink-primary)] hover:bg-[var(--accent-gold-dark)] active:scale-95 disabled:opacity-50"
            )}
          >
            {loadingOpinion ? "Normalizando corpus..." : opinion ? "Dictamen Generado" : "Generar Dictamen IA"}
            {!loadingOpinion && !opinion && <Sparkles className="w-3 h-3" />}
          </button>
        </div>

        <div className="p-4 md:p-8 min-h-[220px]">
          {opinion ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="prose prose-invert max-w-none text-xs leading-[1.8] text-slate-200 font-sans tracking-wide break-words">
                 <p className="whitespace-pre-wrap first-letter:text-4xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:text-[var(--accent-gold)] break-words">
                   {opinion}
                 </p>
               </div>
               
               <div className="pt-6 border-t border-white/5 flex gap-4">
                 <button 
                  onClick={() => onSendToAnalysis(entry)}
                  className="px-4 py-2 border border-white/20 text-white text-[9px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all flex items-center gap-2"
                 >
                   Estrategia Profunda <ArrowRight className="w-3 h-3" />
                 </button>
               </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-30 py-12">
               <div className="w-12 h-12 mb-6 border border-dashed border-white/20 rounded-full flex items-center justify-center">
                 <Search className="w-5 h-5 text-white" />
               </div>
               <p className="text-[9px] uppercase tracking-widest text-white leading-relaxed max-w-[200px]">
                 Inicie la consulta con el motor de inteligencia para obtener plazos y riesgos probable.
               </p>
            </div>
          )}
        </div>

        <div className="p-4 bg-black/40 text-center">
           <p className="text-[8px] uppercase tracking-[0.2em] text-white/30 font-bold">
             Aviso: Este contenido es generado por IA para apoyo profesional. No garantiza éxito y no sustituye asesoría legal humana.
           </p>
        </div>
      </section>
    </div>
  );
}
