import React from "react";
import { X, HelpCircle, Book, Target, Zap, Shield, Search, Radar, BookOpen } from "lucide-react";

interface HelpGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpGuide({ isOpen, onClose }: HelpGuideProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-500">
        <div className="p-4 md:p-8 border-b border-[var(--border-light)] bg-[var(--ink-primary)] text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[var(--accent-gold)] mb-1 block">Manual de Operación</span>
            <h2 className="text-xl md:text-2xl font-serif font-bold uppercase tracking-tight">Guía del Sistema</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="space-y-10">
            {/* Advanced Features */}
            <section>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)] mb-6 border-b border-slate-100 pb-2">
                <Zap className="w-4 h-4" /> Funcionalidades Avanzadas
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 p-2 bg-slate-100 rounded-sm">
                    <Search className="w-4 h-4 text-[var(--ink-primary)]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--ink-primary)] mb-1">Búsqueda Inteligente</h4>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed font-serif italic">
                      Utilice el lenguaje natural para buscar conceptos legales. El sistema analizará el contenido semántico de las publicaciones del Diario Oficial.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 p-2 bg-slate-100 rounded-sm">
                    <Radar className="w-4 h-4 text-[var(--ink-primary)]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--ink-primary)] mb-1">Radar de Vigilancia (Watchlist)</h4>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed font-serif italic">
                      Configure objetivos de seguimiento por nombre, expediente o juzgado. Recibirá notificaciones en tiempo real cuando el sistema detecte coincidencias.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 p-2 bg-slate-100 rounded-sm">
                    <BookOpen className="w-4 h-4 text-[var(--ink-primary)]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--ink-primary)] mb-1">Estrategia Asistida por IA</h4>
                    <p className="text-xs text-[var(--ink-muted)] leading-relaxed font-serif italic">
                      Genera dictámenes automáticos basados en jurisprudencia y normativa de Yucatán. Analiza casos complejos y estima probabilidades de éxito.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Legal Terms Glossary */}
            <section>
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-gold)] mb-6 border-b border-slate-100 pb-2">
                <Book className="w-4 h-4" /> Glosario de Términos (Yucatán)
              </h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-slate-50 border-l-2 border-[var(--accent-gold)]">
                  <span className="text-[10px] font-bold text-[var(--ink-primary)] uppercase tracking-widest block mb-1">Diario Oficial</span>
                  <p className="text-[11px] text-[var(--ink-muted)] font-serif italic">Órgano de difusión oficial del Gobierno del Estado de Yucatán, donde se publican leyes, reglamentos, decretos y acuerdos.</p>
                </div>

                <div className="p-4 bg-slate-50 border-l-2 border-[var(--ink-primary)]">
                  <span className="text-[10px] font-bold text-[var(--ink-primary)] uppercase tracking-widest block mb-1">Acuerdo por Lista</span>
                  <p className="text-[11px] text-[var(--ink-muted)] font-serif italic">Tipo de notificación judicial que se realiza mediante la publicación de una síntesis del acuerdo en las listas que se fijan en los estrados de los tribunales.</p>
                </div>

                <div className="p-4 bg-slate-50 border-l-2 border-[var(--accent-gold)]">
                  <span className="text-[10px] font-bold text-[var(--ink-primary)] uppercase tracking-widest block mb-1">Jurisdicción Voluntaria</span>
                  <p className="text-[11px] text-[var(--ink-muted)] font-serif italic">Procedimientos judiciales en los que no existe una controversia entre partes y se requiere la intervención del juez para dar fe de ciertos hechos.</p>
                </div>
              </div>
            </section>

            {/* Security */}
            <section className="p-6 bg-[var(--bg-secondary)] border border-[var(--border-light)] rounded-sm">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-[var(--accent-gold)]" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-[var(--ink-primary)]">Seguridad Institucional</h4>
              </div>
              <p className="text-[11px] text-[var(--ink-muted)] font-serif italic mb-4">
                Toda la información procesada por la IA se maneja bajo estrictos protocolos de confidencialidad. Los dictámenes son referenciales y deben ser validados por un profesional certificado.
              </p>
              <div className="flex items-center gap-2">
                <Target className="w-3 h-3 text-emerald-500" />
                <span className="text-[9px] font-bold uppercase tracking-tighter text-emerald-700">Encriptación de Punto a Punto Activa</span>
              </div>
            </section>
          </div>
        </div>

        <div className="p-4 md:p-8 border-t border-[var(--border-light)] bg-slate-50">
          <button 
            onClick={onClose}
            className="w-full py-4 bg-[var(--ink-primary)] text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-[var(--accent-gold)] transition-all flex items-center justify-center gap-2"
          >
            Entendido, Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
