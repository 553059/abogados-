import React, { useState, useMemo } from "react";
import { ChevronRight, FileText, Landmark, Users, Hash, Filter, ArrowUpDown, Calendar, LucideIcon, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { GazetteEntry } from "@/types";

interface ResultsPanelProps {
  items: GazetteEntry[];
  loading: boolean;
  selectedId?: string;
  onSelectEntry: (entry: GazetteEntry) => void;
}

type SortField = "score" | "date" | "type";
type SortOrder = "asc" | "desc";

export default function ResultsPanel({ items, loading, selectedId, onSelectEntry }: ResultsPanelProps) {
  const [minScore, setMinScore] = useState<number>(0);
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [pubType, setPubType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortField>("score");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [showRefinements, setShowRefinements] = useState(false);

  const publicationTypes = useMemo(() => {
    const types = new Set(items.map(i => i.tipo));
    return ["all", ...Array.from(types)];
  }, [items]);

  const filteredAndSortedItems = useMemo(() => {
    let result = [...items];

    // Filtering
    if (minScore > 0) {
      result = result.filter(i => (i.score || 0) >= minScore);
    }
    if (startDate) {
      result = result.filter(i => i.fecha_publicacion >= startDate);
    }
    if (endDate) {
      result = result.filter(i => i.fecha_publicacion <= endDate);
    }
    if (pubType !== "all") {
      result = result.filter(i => i.tipo === pubType);
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === "score") {
        comparison = (a.score || 0) - (b.score || 0);
      } else if (sortBy === "date") {
        comparison = a.fecha_publicacion.localeCompare(b.fecha_publicacion);
      } else if (sortBy === "type") {
        comparison = a.tipo.localeCompare(b.tipo);
      }

      return sortOrder === "desc" ? -comparison : comparison;
    });

    return result;
  }, [items, minScore, startDate, endDate, pubType, sortBy, sortOrder]);

  const handleExportCSV = () => {
    const headers = ["Score", "Fecha", "Tipo", "Título", "Expediente", "Juzgado", "Contenido"];
    const rows = filteredAndSortedItems.map(item => [
      `"${item.score || 0}%"`,
      `"${item.fecha_publicacion}"`,
      `"${item.tipo}"`,
      `"${item.titulo.replace(/"/g, '""')}"`,
      `"${item.expediente || 'N/A'}"`,
      `"${item.juzgado.replace(/"/g, '""')}"`,
      `"${item.contenido.replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `resultados_abogado_virtual_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "desc" ? "asc" : "desc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  const SortHeader = ({ field, label, icon: Icon, width }: { field: SortField; label: string; icon: LucideIcon; width?: string }) => (
    <th 
      className={cn(
        "px-6 py-4 text-left text-[9px] uppercase tracking-widest font-bold cursor-pointer transition-colors hover:bg-[var(--bg-tertiary)]",
        sortBy === field ? "text-[var(--accent-gold)]" : "text-[var(--ink-muted)]",
        width
      )}
      onClick={() => toggleSort(field)}
    >
      <div className="flex items-center gap-2">
        <Icon className="w-3 h-3 opacity-50" />
        {label}
        <ArrowUpDown className={cn("w-2.5 h-2.5", sortBy === field ? "opacity-100" : "opacity-0")} />
      </div>
    </th>
  );

  return (
    <section className="legal-card bg-white mt-12 mb-8">
      <div className="p-6 md:p-8 border-b border-[var(--border-light)] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[var(--accent-gold)] mb-1 block">Hallazgos Localizados</span>
          <h3 className="text-xl md:text-2xl font-serif font-bold uppercase tracking-tight text-[var(--ink-primary)]">Resultados de la Búsqueda</h3>
        </div>
        <div className="flex flex-wrap items-center gap-3 md:gap-4 mt-2 md:mt-0">
          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--ink-muted)] w-full sm:w-auto text-left sm:text-right">
            {filteredAndSortedItems.length} Registros Encontrados
          </div>
          <button 
            onClick={handleExportCSV}
            disabled={filteredAndSortedItems.length === 0}
            className="flex-1 sm:flex-none justify-center flex items-center gap-2 px-3 py-2 md:px-4 border border-[var(--border-strong)] text-[var(--ink-primary)] text-[10px] font-bold uppercase tracking-widest hover:bg-[var(--bg-secondary)] transition-all disabled:opacity-50"
          >
            <Download className="w-3 h-3" />
            Exportar
          </button>
          <button 
            onClick={() => setShowRefinements(!showRefinements)}
            className={cn(
              "flex-1 sm:flex-none justify-center flex items-center gap-2 px-3 py-2 md:px-4 border text-[10px] font-bold uppercase tracking-widest transition-all",
              showRefinements ? "bg-[var(--ink-primary)] text-white border-[var(--ink-primary)]" : "border-[var(--border-strong)] text-[var(--ink-primary)]"
            )}
          >
            <Filter className={cn("w-3 h-3", showRefinements && "fill-white")} />
            Filtros
          </button>
        </div>
      </div>

      {showRefinements && (
        <div className="p-6 bg-[var(--bg-secondary)] border-b border-[var(--border-light)] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in slide-in-from-top-2 duration-300">
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
              <ArrowUpDown className="w-3 h-3" /> Relevancia Mínima
            </label>
            <div className="flex items-center gap-3">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={minScore} 
                onChange={(e) => setMinScore(parseInt(e.target.value))}
                className="flex-1 accent-[var(--accent-gold)] h-1.5 bg-[var(--border-strong)] rounded-full appearance-none"
              />
              <span className="text-[10px] font-mono font-bold w-8">{minScore}%</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
              <Calendar className="w-3 h-3" /> Rango de Fechas
            </label>
            <div className="flex items-center gap-2">
              <input 
                type="date" 
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="flex-1 bg-white border border-[var(--border-strong)] px-2 py-1 text-[10px] outline-none focus:border-[var(--accent-gold)]"
              />
              <span className="text-slate-300">-</span>
              <input 
                type="date" 
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="flex-1 bg-white border border-[var(--border-strong)] px-2 py-1 text-[10px] outline-none focus:border-[var(--accent-gold)]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)] flex items-center gap-2">
              <FileText className="w-3 h-3" /> Tipo de Publicación
            </label>
            <select 
              value={pubType}
              onChange={(e) => setPubType(e.target.value)}
              className="w-full bg-white border border-[var(--border-strong)] px-3 py-1 text-[10px] font-bold uppercase tracking-widest outline-none focus:border-[var(--accent-gold)] appearance-none"
            >
              {publicationTypes.map(t => (
                <option key={t} value={t}>{t === "all" ? "Todos los tipos" : t}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button 
              onClick={() => {
                setMinScore(0);
                setStartDate("");
                setEndDate("");
                setPubType("all");
              }}
              className="text-[9px] font-bold uppercase tracking-[0.2em] text-[var(--ink-muted)] hover:text-[var(--error)] transition-colors underline underline-offset-4"
            >
              Restablecer Filtros
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[800px]">
          <thead className="bg-[var(--bg-secondary)] border-b border-[var(--border-strong)]">
            <tr>
              <SortHeader field="score" label="Score" icon={ArrowUpDown} width="w-24" />
              <SortHeader field="type" label="Asunto / Título" icon={FileText} />
              <th className="px-6 py-4 text-left text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)]">Expediente</th>
              <th className="px-6 py-4 text-left text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)]">Tribunal / Juzgado</th>
              <th className="px-6 py-4 text-left text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)] w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-light)]">
            {loading ? (
              [1, 2, 3].map(i => (
                <tr key={i} className="animate-pulse">
                  <td colSpan={5} className="px-6 py-8 h-20 bg-slate-50/50" />
                </tr>
              ))
            ) : filteredAndSortedItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-20 text-center">
                  <FileText className="w-12 h-12 mx-auto mb-4 text-slate-200 stroke-1" />
                  <p className="text-sm text-[var(--ink-muted)] italic font-serif">No hay coincidencias con los filtros aplicados.</p>
                </td>
              </tr>
            ) : (
              filteredAndSortedItems.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => onSelectEntry(item)}
                  className={cn(
                    "group cursor-pointer transition-all hover:bg-[var(--bg-secondary)]",
                    selectedId === item.id && "bg-[var(--bg-tertiary)] border-l-4 border-l-[var(--accent-gold)]"
                  )}
                >
                  <td className="px-6 py-5">
                    <div className={cn(
                      "inline-flex items-center justify-center h-8 px-3 text-[10px] font-bold font-mono tracking-tighter border",
                      (item.score || 0) > 80 
                        ? "bg-[var(--ink-primary)] text-white border-[var(--ink-primary)]" 
                        : "bg-white text-[var(--ink-primary)] border-[var(--border-strong)]"
                    )}>
                      {item.score ? `${Math.round(item.score)}%` : "N/A"}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest font-bold text-[var(--accent-gold)] block mb-1">
                        {item.tipo} • {item.fecha_publicacion}
                      </span>
                      <h4 className="text-sm font-bold text-[var(--ink-primary)] leading-tight lowercase first-letter:uppercase mb-1">
                        {item.titulo}
                      </h4>
                      <p className="text-[10px] text-[var(--ink-secondary)] line-clamp-1 italic font-serif">
                        {item.contenido}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-xs font-mono font-medium text-[var(--ink-primary)] flex items-center gap-2">
                       <Hash className="w-3 h-3 opacity-30" /> {item.expediente || "NO EXP."}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-xs text-[var(--ink-secondary)] flex items-center gap-2">
                       <Landmark className="w-3.5 h-3.5 opacity-30" /> {item.juzgado}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <ChevronRight className="w-4 h-4 text-[var(--accent-gold)] opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0" />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
