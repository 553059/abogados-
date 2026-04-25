import React from "react";
import { Radar, Clock, Bookmark, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { GazetteEntry } from "@/types";

interface FeedPanelProps {
  items: GazetteEntry[];
  selectedId?: string;
  onSelectEntry: (entry: GazetteEntry) => void;
  loading: boolean;
}

export default function FeedPanel({ items, selectedId, onSelectEntry, loading }: FeedPanelProps) {
  return (
    <section className="legal-card bg-white mt-1">
       <div className="p-6 border-b border-[var(--border-light)] bg-[var(--bg-secondary)]">
        <div className="flex items-center gap-3 mb-1">
          <Radar className="w-4 h-4 text-[var(--accent-gold)]" />
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] font-mono text-[var(--ink-primary)]">Radar Gazette</h3>
        </div>
        <p className="text-[10px] text-[var(--ink-muted)] uppercase tracking-tighter font-bold">Últimos movimientos del boletín oficial</p>
      </div>

      <div className="max-h-[600px] overflow-y-auto divide-y divide-[var(--border-light)]">
        {loading ? (
          [1, 2, 3, 4].map(i => (
            <div key={i} className="p-6 animate-pulse space-y-2">
              <div className="h-2 w-1/3 bg-slate-100" />
              <div className="h-4 w-full bg-slate-100" />
            </div>
          ))
        ) : items.length === 0 ? (
          <div className="p-10 text-center text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
            Sin actividad reciente en el radar
          </div>
        ) : (
          items.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectEntry(item)}
              className={cn(
                "w-full text-left p-6 transition-all hover:bg-slate-50 flex items-start gap-4 relative group",
                selectedId === item.id && "bg-[var(--bg-tertiary)]"
              )}
            >
              <div className="mt-1">
                <Bookmark className={cn(
                  "w-3.5 h-3.5 transition-colors",
                  selectedId === item.id ? "text-[var(--accent-gold)] fill-[var(--accent-gold)]" : "text-slate-200"
                )} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
                    {item.fecha_publicacion}
                  </span>
                  <div className="flex items-center gap-1 text-[8px] font-bold uppercase text-[var(--accent-gold)] bg-[var(--bg-secondary)] px-1.5 py-0.5 border border-[var(--border-strong)]">
                    <Clock className="w-2 h-2" /> Ahora
                  </div>
                </div>
                <h4 className="text-xs font-bold text-[var(--ink-primary)] mb-1 leading-tight lowercase first-letter:uppercase truncate">
                  {item.titulo}
                </h4>
                <p className="text-[9px] text-[var(--ink-muted)] font-mono truncate tracking-tight uppercase">
                  {item.juzgado}
                </p>
              </div>
              <ChevronRight className={cn(
                "w-4 h-4 mt-2 text-[var(--accent-gold)] transition-all",
                selectedId === item.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"
              )} />
            </button>
          ))
        )}
      </div>
      
      <div className="p-4 bg-[var(--bg-secondary)] border-t border-[var(--border-light)] text-center">
        <button className="text-[9px] font-bold uppercase tracking-widest hover:text-[var(--accent-gold)] transition-colors">
          Cargar Siguiente Bloque →
        </button>
      </div>
    </section>
  );
}
