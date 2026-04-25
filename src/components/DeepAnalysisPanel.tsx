import React, { useEffect, useState } from "react";
import { FileText, BookOpen, Download, AlertTriangle, Sparkles, FileUp, ClipboardCheck, ArrowRight, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { Analysis, DocumentReview } from "@/types";
import ReactMarkdown from "react-markdown";

interface DeepAnalysisPanelProps {
  analysis: Analysis | null;
  draft: any;
  documentReview: DocumentReview | null;
  documentLoading: boolean;
  onAnalyze: (values: any) => void;
  onDownload: (id: string) => void;
  onAnalyzeDocument: (file: File) => void;
  onUseDocumentReview: () => void;
  loading: boolean;
}

export default function DeepAnalysisPanel({
  analysis,
  draft,
  documentReview,
  documentLoading,
  onAnalyze,
  onDownload,
  onAnalyzeDocument,
  onUseDocumentReview,
  loading,
}: DeepAnalysisPanelProps) {
  const [form, setForm] = useState({ titulo_caso: "", tipo_caso: "civil", descripcion_caso: "" });

  useEffect(() => {
    if (draft) {
      setForm({
        titulo_caso: draft.titulo_caso || "",
        tipo_caso: draft.tipo_caso || "civil",
        descripcion_caso: draft.descripcion_caso || "",
      });
    }
  }, [draft]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(form);
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 max-w-7xl mx-auto py-6 md:py-12 animate-in fade-in duration-500">
      <div className="lg:col-span-12 mb-4 text-center md:text-left px-4">
        <div className="flex flex-col md:flex-row items-center gap-4 mb-2">
          <BookOpen className="w-8 h-8 text-[var(--accent-gold)]" />
          <h2 className="text-2xl md:text-4xl font-serif font-bold uppercase tracking-tight text-[var(--ink-primary)]">Laboratorio de Estrategia Jurídica</h2>
        </div>
        <p className="text-[9px] md:text-sm text-[var(--ink-secondary)] tracking-[0.2em] uppercase font-bold">Análisis fáctico y fundamentación mediante el motor de inteligencia legal del estado.</p>
      </div>

      {/* Input Side */}
      <div className="lg:col-span-5 space-y-8 px-2 md:px-0">
        <section className="legal-card p-6 md:p-8 bg-white border-t-4 border-[var(--ink-primary)]">
          <div className="flex items-center justify-between mb-8">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--accent-gold)]">Definición de Asunto</span>
            <button 
              onClick={() => setForm({ titulo_caso: "", tipo_caso: "civil", descripcion_caso: "" })}
              className="text-[9px] uppercase font-bold text-[var(--ink-muted)] hover:text-[var(--error)]"
            >
              Reiniciar Formulario
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-1.5 flex flex-col">
              <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">Título de Identificación</label>
              <input
                type="text"
                value={form.titulo_caso}
                onChange={(e) => setForm({ ...form, titulo_caso: e.target.value })}
                className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none text-sm font-bold uppercase tracking-wide"
                placeholder="Ej. Juicio Sucesorio Intestamentario - Pérez May"
                required
              />
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">Materia / Rama Jurídica</label>
              <select
                value={form.tipo_caso}
                onChange={(e) => setForm({ ...form, tipo_caso: e.target.value })}
                className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none text-xs appearance-none cursor-pointer font-bold uppercase tracking-widest"
              >
                <option value="civil">Rama Civil</option>
                <option value="familiar">Rama Familiar</option>
                <option value="penal">Materia Penal</option>
                <option value="mercantil">Títulos Mercantiles</option>
                <option value="sucesorio">Sucesiones / Herencias</option>
              </select>
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">Cuerpo del Asunto (Hechos, Riesgos, Pretensiones)</label>
              <textarea
                value={form.descripcion_caso}
                onChange={(e) => setForm({ ...form, descripcion_caso: e.target.value })}
                rows={12}
                className="w-full p-4 bg-[var(--bg-secondary)] border border-[var(--border-light)] focus:border-[var(--accent-gold)] outline-none text-sm font-serif leading-relaxed shadow-inner"
                placeholder="Describa a detalle el caso..."
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--ink-primary)] text-white py-4 font-bold tracking-[0.2em] uppercase text-[10px] hover:bg-[var(--accent-gold)] transition-all flex items-center justify-center gap-3 group disabled:opacity-50"
            >
              {loading ? "Normalizando Hechos..." : "Generar Estrategia Profunda"}
              {!loading && <Sparkles className="w-4 h-4 group-hover:scale-110 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 p-4 bg-orange-50 border border-orange-100 flex gap-4">
             <AlertTriangle className="w-5 h-5 text-orange-400 flex-shrink-0" />
             <p className="text-[10px] text-orange-800 leading-normal">Este análisis es preliminar. Todas las citas legales contenidas deben ser validadas contra la legislación local vigente del Estado de Yucatán.</p>
          </div>
        </section>

        {/* Document Lab */}
        <section className="legal-card p-6 md:p-8 bg-[var(--bg-secondary)] border-l-4 border-[var(--accent-gold)]">
          <div className="flex items-center gap-3 mb-6">
            <FileUp className="w-5 h-5 text-[var(--accent-gold)]" />
            <h4 className="font-bold uppercase tracking-[0.2em] text-xs text-[var(--ink-primary)]">Laboratorio de Documentos</h4>
          </div>
          
          <div className="space-y-6">
            <div className="border-2 border-dashed border-[var(--border-strong)] p-6 md:p-8 text-center bg-white/50 group hover:bg-white hover:border-[var(--accent-gold)] transition-all cursor-pointer relative">
              <input 
                type="file" 
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => e.target.files?.[0] && onAnalyzeDocument(e.target.files[0])}
                accept=".pdf,.txt"
              />
              <FileText className="w-8 h-8 mx-auto mb-4 text-[var(--ink-muted)] group-hover:text-[var(--accent-gold)] transition-colors" />
              <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">Cargar PDF / TXT para Resumen</p>
            </div>

            {documentReview && (
              <div className="p-6 bg-white border border-[var(--border-light)] animate-in slide-in-from-top-4 duration-500">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-[9px] font-bold text-[var(--accent-gold)] uppercase tracking-tighter">{documentReview.filename}</span>
                  <button 
                    onClick={onUseDocumentReview}
                    className="text-[9px] font-bold text-[var(--ink-primary)] uppercase underline flex items-center gap-1"
                  >
                    Usar en Caso <ArrowRight className="w-2.5 h-2.5" />
                  </button>
                </div>
                <p className="text-[11px] font-serif leading-relaxed line-clamp-4 italic text-[var(--ink-secondary)]">
                  {documentReview.analysis}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Output Side */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="flex items-center justify-between px-2">
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[var(--ink-muted)]">Resultado de Inspección</span>
          {analysis && (
             <button 
              onClick={() => onDownload(analysis.id)}
              className="text-[10px] uppercase font-bold text-[var(--accent-gold)] flex items-center gap-2 hover:text-[var(--accent-gold-dark)] transition-colors"
             >
               Descargar Dictamen PDF <Download className="w-3.5 h-3.5" />
             </button>
          )}
        </div>

        <div className="legal-card flex-1 bg-white relative overflow-hidden flex flex-col shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-[var(--accent-gold)]" />
          
          <div className="p-6 md:p-12 h-full">
            {analysis ? (
              <div className="animate-in fade-in zoom-in-95 duration-700">
                <div className="mb-10 text-center border-b border-[var(--border-light)] pb-6 md:pb-10">
                   <div className="inline-flex items-center gap-2 text-[var(--accent-gold)] uppercase tracking-[0.4em] font-bold text-[9px] mb-4">
                     <ClipboardCheck className="w-4 h-4" /> DICTAMEN DE ESTRATEGIA PROCESAL
                   </div>
                   <h3 className="text-2xl md:text-4xl font-serif font-bold uppercase tracking-tighter mb-4 text-[var(--ink-primary)]">{analysis.titulo}</h3>
                   <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                     <span>MATERIA: {analysis.tipo}</span>
                     <span>EXPEDIDO: {analysis.created_at.slice(0, 10)}</span>
                     <span>CERT. NO: {analysis.id.slice(0, 8)}</span>
                   </div>
                </div>

                <div className="markdown-body font-sans text-sm leading-[1.8] text-[var(--ink-primary)]">
                  <ReactMarkdown>{analysis.analisis}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-24">
                <div className="w-24 h-24 mb-8 bg-[var(--bg-secondary)] rounded-full flex items-center justify-center border-2 border-dashed border-[var(--border-strong)]">
                   <Sparkles className="w-10 h-10 text-[var(--ink-muted)] opacity-30" />
                </div>
                <h4 className="text-xl font-serif font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)] mb-4">Dictamen no emitido</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-[var(--ink-muted)] max-w-xs leading-relaxed">Complete el cuerpo del asunto a la izquierda y presione generar para habilitar el motor estratégico.</p>
              </div>
            )}
          </div>

          <div className="p-6 bg-[var(--ink-primary)] flex items-center justify-between text-white">
             <div className="flex items-center gap-3">
               <Shield className="w-5 h-5 text-[var(--accent-gold)]" />
               <div className="text-[8px] uppercase tracking-[0.2em] font-bold opacity-60">
                 Firmado Digitalmente por el Motor IA Yucatán 2026
               </div>
             </div>
             <div className="text-[8px] font-mono opacity-40">AUTO-GEN-SEQ-ANL-{new Date().getTime().toString().slice(-6)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
