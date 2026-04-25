import React from "react";
import { Search, RotateCcw, Filter, Calendar, Briefcase, Landmark, AlignLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchPanelProps {
  filters: any;
  onFiltersChange: (filters: any) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClear: () => void;
  loading: boolean;
  onLoadLatest: () => void;
}

export default function SearchPanel({
  filters,
  onFiltersChange,
  onSubmit,
  onClear,
  loading,
  onLoadLatest,
}: SearchPanelProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    onFiltersChange({ ...filters, [e.target.name]: e.target.value });
  };

  const activeCount = Object.values(filters).filter(v => !!v).length;

  return (
    <section className="legal-card p-4 md:p-8 bg-white mb-8 border-t-4 border-[var(--ink-primary)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 mb-8 md:mb-10">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-2 text-[var(--accent-gold)] uppercase tracking-[0.3em] font-bold text-[10px]">
            <Search className="w-3.5 h-3.5" /> Motor de Búsqueda Inteligente
          </div>
          <h3 className="text-lg md:text-3xl font-serif font-bold uppercase tracking-tight text-[var(--ink-primary)]">Localice Publicaciones Oficiales</h3>
        </div>
        <p className="text-[9px] md:text-[11px] text-[var(--ink-muted)] max-w-full md:max-w-xs font-sans leading-relaxed text-center md:text-right uppercase tracking-[0.1em] md:tracking-wider font-medium">
          Búsqueda optimizada por semántica legal. Normalización de expedientes y nombres de partes.
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
        <div className="space-y-1.5 flex flex-col">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
            <Landmark className="w-3 h-3" /> Nombre de Parte
          </label>
          <div className="relative group">
            <input
              type="text"
              name="nombre"
              value={filters.nombre}
              onChange={handleChange}
              className="w-full pl-0 pr-4 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none transition-all text-sm h-10"
              placeholder="Ej. Juan Pérez May"
            />
          </div>
        </div>

        <div className="space-y-1.5 flex flex-col">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
            <Calendar className="w-3 h-3" /> Fecha de Publicación
          </label>
          <input
            type="date"
            name="fecha"
            value={filters.fecha}
            onChange={handleChange}
            className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none transition-all text-sm h-10 uppercase font-mono"
          />
        </div>

        <div className="space-y-1.5 flex flex-col">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
            <Briefcase className="w-3 h-3" /> Número de Expediente
          </label>
          <input
            type="text"
            name="expediente"
            value={filters.expediente}
            onChange={handleChange}
            className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none transition-all text-sm h-10 font-mono tracking-tighter"
            placeholder="00123/2024 o 123/24"
          />
        </div>

        <div className="space-y-1.5 flex flex-col">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
            <Landmark className="w-3 h-3" /> Juzgado
          </label>
          <input
            type="text"
            name="juzgado"
            value={filters.juzgado}
            onChange={handleChange}
            className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none transition-all text-sm h-10"
            placeholder="Ej. Segundo Familiar"
          />
        </div>

        <div className="lg:col-span-3 space-y-1.5 flex flex-col">
          <label className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
            <AlignLeft className="w-3 h-3" /> Consulta Libre (Búsqueda por Texto)
          </label>
          <input
            type="text"
            name="query_libre"
            value={filters.query_libre}
            onChange={handleChange}
            className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none transition-all text-sm h-10"
            placeholder="Palabras clave en el cuerpo de la publicación: edictos, remates, divorcio..."
          />
        </div>

      <div className="lg:col-span-1 flex flex-col sm:flex-row items-end gap-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:flex-1 bg-[var(--ink-primary)] text-white h-11 px-2 md:px-4 font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:bg-[var(--accent-gold)] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
          >
            <span className="whitespace-nowrap">{loading ? "Analizando..." : "Ejecutar Búsqueda"}</span>
            {!loading && <Search className="w-3 h-3 group-hover:scale-125 transition-transform" />}
          </button>
          <button
            type="button"
            onClick={onClear}
            className="w-full sm:w-auto p-3 border border-[var(--border-strong)] text-[var(--ink-primary)] hover:bg-slate-50 transition-all group flex items-center justify-center sm:shrink-0"
            title="Reiniciar Filtros"
          >
            <RotateCcw className={cn("w-4 h-4 group-hover:-rotate-90 transition-transform", activeCount > 0 && "text-[var(--accent-gold)]")} />
            <span className="sm:hidden ml-2 text-[9px] font-bold uppercase tracking-widest">Reiniciar</span>
          </button>
        </div>
      </form>

      <div className="mt-8 pt-6 border-t border-[var(--border-light)] flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-4">
          <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[var(--accent-gold)] rounded-full"/> Nombres Normalizados</span>
          <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[var(--accent-gold)] rounded-full"/> Fuzzy Match 90%</span>
          <span className="flex items-center gap-2"><div className="w-1 h-1 bg-[var(--accent-gold)] rounded-full"/> Cruce de Datos</span>
        </div>
        <button onClick={onLoadLatest} className="text-[var(--ink-primary)] hover:text-[var(--accent-gold)] transition-colors underline decoration-[var(--accent-gold)] underline-offset-4 text-center">
          Ver Últimas Publicaciones (Feed Diario)
        </button>
      </div>
    </section>
  );
}
