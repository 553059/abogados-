import React from "react";
import { Activity, Shield, Bell, Calendar, ChevronRight, Zap, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { GazetteEntry, WatchlistItem } from "@/types";

interface ControlRoomPanelProps {
  searchResults: GazetteEntry[];
  watchlist: WatchlistItem[];
  latestFeed: GazetteEntry[];
  selectedEntry: GazetteEntry | null;
  onApplyPreset: (values: any) => void;
  onLoadLatest: () => void;
  onOpenWatchlist: () => void;
  onOpenAnalysis: () => void;
}

const searchPresets = [
  { id: "persona", label: "Persona con Error", values: { nombre: "Juan Peres May" } },
  { id: "expediente", label: "Exp. con Ceros", values: { expediente: "123/24" } },
  { id: "juzgado", label: "Juzgado Cercano", values: { juzgado: "Juzgado Segundo Civil Mérida" } },
];

export default function ControlRoomPanel({
  searchResults,
  watchlist,
  latestFeed,
  selectedEntry,
  onApplyPreset,
  onLoadLatest,
  onOpenWatchlist,
  onOpenAnalysis,
}: ControlRoomPanelProps) {
  const totalTrackedMatches = watchlist.reduce((sum, item) => sum + (item.matches || 0), 0);
  const highlightedAlerts = watchlist.filter((item) => (item.matches || 0) > 0).slice(0, 2);

  return (
    <div className="grid lg:grid-cols-3 gap-6 mb-8">
      {/* Primary Status Card */}
      <div className="lg:col-span-2 legal-card p-4 md:p-8 relative overflow-hidden institutional-gradient">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent-gold)]/5 rounded-full -mr-16 -mt-16 border border-[var(--accent-gold)]/10" />
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:gap-0 mb-6 md:mb-8">
          <div className="text-center md:text-left w-full md:w-auto">
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[var(--accent-gold)] mb-2 block">
              Operaciones en Tiempo Real
            </span>
            <h2 className="text-2xl md:text-4xl italic mb-3 md:mb-4">Centro de Comando Jurídico</h2>
            <p className="text-[var(--ink-secondary)] max-w-lg leading-relaxed text-xs md:text-sm mx-auto md:mx-0">
              Tablero consolidado para la detección de señales judiciales. Supervise el radar diario y ejecute búsquedas inteligentes sobre la base oficial del estado.
            </p>
          </div>
          <div className={cn(
            "px-4 py-1.5 rounded-sm border flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest self-center md:self-start",
            latestFeed.length > 0 ? "bg-green-50 text-green-700 border-green-200" : "bg-orange-50 text-orange-700 border-orange-200"
          )}>
            <Activity className="w-3 h-3 animate-pulse" />
            {latestFeed.length > 0 ? "Radar Activo" : "Esperando Señal"}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Alertas Activas", value: watchlist.length, icon: Shield },
            { label: "Resultados", value: searchResults.length, icon: Target },
            { label: "Match Histórico", value: totalTrackedMatches, icon: Zap },
            { label: "Última Carga", value: latestFeed[0]?.fecha_publicacion || "--", icon: Calendar },
          ].map((stat, i) => (
            <div key={i} className="p-4 border border-[var(--border-light)] bg-white shadow-sm flex flex-col gap-1">
              <div className="flex items-center justify-between text-[var(--ink-muted)] mb-1">
                <stat.icon className="w-3.5 h-3.5" />
                <span className="text-[9px] uppercase tracking-tighter font-bold">{stat.label}</span>
              </div>
              <span className="text-2xl font-serif text-[var(--ink-primary)]">{stat.value}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row flex-wrap gap-3">
          <div className="flex gap-3">
            <button onClick={onOpenWatchlist} className="btn-primary flex items-center justify-center flex-1 md:flex-none gap-2">
              Ver Seguimiento <ChevronRight className="w-3 h-3" />
            </button>
            <button onClick={onOpenAnalysis} className="btn-secondary flex-1 md:flex-none text-center">Estrategia IA</button>
          </div>
          
          <div className="flex flex-wrap items-center gap-2 mt-4 md:mt-0 md:ml-auto w-full md:w-auto">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)] block w-full sm:w-auto mb-1 sm:mb-0">Atajos:</span>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              {searchPresets.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onApplyPreset(p.values)}
                  className="flex-1 sm:flex-none px-3 py-1.5 md:py-1 text-[10px] font-medium border border-[var(--border-strong)] border-dashed hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors rounded-sm uppercase text-center"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Focus & Alerts Card */}
      <div className="flex flex-col gap-6">
        <div className="flex-1 legal-card p-6 flex flex-col bg-[var(--ink-primary)] text-white relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 flex flex-col h-full uppercase">
            <div className="flex items-center gap-2 text-[var(--accent-gold)] mb-6 tracking-widest font-bold text-xs">
              <Shield className="w-4 h-4" /> Registro en Foco
            </div>
            
            {selectedEntry ? (
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl font-serif normal-case italic leading-tight mb-2">
                  {selectedEntry.titulo}
                </h3>
                <p className="text-[var(--ink-muted)] text-[10px] font-mono mb-4 tracking-wider">
                  EXP. {selectedEntry.expediente} • {selectedEntry.juzgado}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {selectedEntry.match_reasons?.slice(0, 3).map((r) => (
                    <span key={r} className="px-2 py-0.5 bg-white/10 border border-white/20 text-[9px] tracking-wide">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center opacity-40">
                <Target className="w-12 h-12 mb-4 stroke-1" />
                <p className="text-[10px] tracking-[0.2em] px-8">Seleccione un registro para inspección inmediata</p>
              </div>
            )}
          </div>
        </div>

        <div className="legal-card p-6 bg-[var(--bg-secondary)] border-l-4 border-[var(--accent-gold)]">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-primary)] flex items-center gap-1.5">
              <Bell className="w-3 h-3" /> Alertas Radar
            </span>
            <button onClick={onOpenWatchlist} className="text-[9px] font-bold text-[var(--accent-gold)] uppercase tracking-tighter hover:underline">Ver Todo</button>
          </div>
          
          <div className="space-y-3">
            {highlightedAlerts.length > 0 ? highlightedAlerts.map((item) => (
              <div key={item.id} className="text-xs">
                <div className="flex justify-between gap-2 font-bold text-[var(--ink-primary)] lowercase">
                  <span className="truncate">{item.valor}</span>
                  <span className="text-[var(--accent-gold)] whitespace-nowrap">{item.matches} matches</span>
                </div>
                <p className="text-[9px] text-[var(--ink-muted)] uppercase tracking-tighter mt-0.5 whitespace-nowrap">Último: {item.last_match_date}</p>
              </div>
            )) : (
              <p className="text-[10px] text-[var(--ink-muted)] italic">Sin novedades detectadas hoy.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
