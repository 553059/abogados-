import React, { useState } from "react";
import { Radar, Plus, Trash2, History, RotateCw, ExternalLink, Shield, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { WatchlistItem } from "@/types";

interface WatchlistPanelProps {
  items: WatchlistItem[];
  onAdd: (form: any) => void;
  onDelete: (id: string) => void;
  onRunCheck: () => void;
  loading: boolean;
  checking: boolean;
}

export default function WatchlistPanel({
  items,
  onAdd,
  onDelete,
  onRunCheck,
  loading,
  checking,
}: WatchlistPanelProps) {
  const [form, setForm] = useState({ tipo: "persona", valor: "", notas: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(form);
    setForm({ tipo: "persona", valor: "", notas: "" });
  };

  return (
    <div className="grid lg:grid-cols-12 gap-8 max-w-7xl mx-auto py-6 md:py-12 animate-in fade-in duration-500">
      {/* Configuration Column */}
      <div className="lg:col-span-4 space-y-8">
        <section className="legal-card p-6 md:p-8 bg-white border-t-4 border-[var(--accent-gold)] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--accent-gold)]/5 rounded-full -mr-12 -mt-12 border border-[var(--accent-gold)]/10" />
          
          <div className="relative z-10 mb-8 md:mb-10 text-center lg:text-left">
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[var(--accent-gold)] mb-2 block">Radar de Vigilancia</span>
            <h3 className="text-xl md:text-3xl italic mb-4">Alta de Seguimiento Judicial</h3>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed font-sans">
              Configure monitoreos persistentes sobre objetivos específicos. El sistema le notificará automáticamente ante cualquier coincidencia en el Diario Oficial.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-1.5 flex flex-col">
              <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">Criterio de Búsqueda</label>
              <select
                value={form.tipo}
                onChange={(e) => setForm({ ...form, tipo: e.target.value as any })}
                className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none text-sm appearance-none cursor-pointer uppercase font-bold tracking-widest text-[var(--ink-primary)]"
              >
                <option value="persona">Persona Fïsica / Moral</option>
                <option value="expediente">Número de Expediente</option>
                <option value="juzgado">Juzgado Específico</option>
              </select>
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">Valor a Monitorear</label>
              <input
                type="text"
                value={form.valor}
                onChange={(e) => setForm({ ...form, valor: e.target.value })}
                className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none text-sm transition-all"
                placeholder="Ej. 123/2024 o Nombre de Parte"
                required
              />
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label className="text-[9px] font-bold uppercase tracking-widest text-[var(--ink-muted)]">Notas del Despacho (Opcional)</label>
              <input
                type="text"
                value={form.notas}
                onChange={(e) => setForm({ ...form, notas: e.target.value })}
                className="w-full px-0 py-2 bg-transparent border-b border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none text-sm italic"
                placeholder="Referencia interna del cliente..."
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[var(--ink-primary)] text-white py-4 font-bold tracking-[0.2em] uppercase text-[10px] hover:bg-[var(--accent-gold)] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
            >
              {loading ? "Registrando objetivo..." : "Activar Seguimiento"}
              {!loading && <Plus className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" />}
            </button>
          </form>
        </section>

        <section className="legal-card p-6 bg-[var(--bg-secondary)] border-l-4 border-[var(--ink-primary)] text-xs">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-4 h-4 text-[var(--accent-gold)]" />
            <h4 className="font-bold uppercase tracking-widest">Escaneo Forzado</h4>
          </div>
          <p className="text-[var(--ink-secondary)] mb-6 leading-relaxed italic">
            El sistema revisa diariamente a las 08:00 AM, pero puede solicitar una inspección manual exhaustiva en este momento.
          </p>
          <button 
            onClick={onRunCheck}
            disabled={checking}
            className="w-full border-2 border-[var(--ink-primary)] text-[var(--ink-primary)] py-3 font-bold uppercase tracking-widest text-[9px] hover:bg-[var(--ink-primary)] hover:text-white transition-all flex items-center justify-center gap-2"
          >
            {checking ? "Escaneando base de datos..." : "Ejecutar revisión manual"}
            <RotateCw className={cn("w-3 h-3", checking && "animate-spin")} />
          </button>
        </section>
      </div>

      {/* List Column */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between px-4 gap-4">
          <div className="text-center sm:text-left">
            <h3 className="text-xl md:text-3xl font-serif italic text-[var(--ink-primary)] mb-1">Radar de Avisos</h3>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--ink-muted)]">Monitoreo activo para Yucatán Legal Ops</p>
          </div>
          <div className="text-[10px] font-mono font-bold text-[var(--ink-muted)] bg-[var(--bg-secondary)] px-3 py-1 rounded-full border border-[var(--border-strong)] mx-auto sm:mx-0 w-fit">
            TOTAL: {items.length} OBJETIVOS
          </div>
        </div>

        <div className="legal-card bg-white overflow-hidden shadow-xl overflow-x-auto">
           <table className="w-full border-collapse min-w-[600px]">
             <thead>
               <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border-strong)]">
                 <th className="px-6 py-5 text-left text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)]">Tipo</th>
                 <th className="px-6 py-5 text-left text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)]">Valor Monitoreado</th>
                 <th className="px-6 py-5 text-center text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)]">Últ. Detección</th>
                 <th className="px-6 py-5 text-center text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)]">Matches</th>
                 <th className="px-6 py-5 text-right text-[9px] uppercase tracking-widest font-bold text-[var(--ink-muted)]">Acciones</th>
               </tr>
             </thead>
             <tbody className="divide-y divide-[var(--border-light)] font-sans">
               {items.length === 0 ? (
                 <tr>
                    <td colSpan={5} className="px-6 py-32 text-center">
                      <Radar className="w-16 h-16 mx-auto mb-6 text-slate-100 animate-pulse" />
                      <p className="text-sm font-serif italic text-[var(--ink-muted)]">No existen objetivos de seguimiento activos.</p>
                    </td>
                 </tr>
               ) : (
                 items.map((item) => (
                   <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                     <td className="px-6 py-6">
                       <span className="bg-[var(--bg-secondary)] text-[var(--ink-primary)] border border-[var(--border-strong)] px-2.5 py-1 text-[9px] font-bold uppercase tracking-tighter">
                         {item.tipo}
                       </span>
                     </td>
                     <td className="px-6 py-6">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-bold text-sm text-[var(--ink-primary)] lowercase first-letter:uppercase">{item.valor}</span>
                          {item.notas && <span className="text-[9px] text-[var(--ink-muted)] italic leading-tight max-w-[200px] truncate">{item.notas}</span>}
                        </div>
                     </td>
                     <td className="px-6 py-6 text-center">
                       <span className="text-xs font-mono text-[var(--ink-secondary)]">
                         {item.last_match_date ? new Date(item.last_match_date).toLocaleDateString() : 'N/A'}
                       </span>
                     </td>
                     <td className="px-6 py-6 text-center">
                       <div className="inline-flex flex-col items-center">
                          <div className={cn(
                            "flex items-center justify-center w-10 h-10 border text-xs font-bold font-mono mb-1",
                            (item.matches || 0) > 0 ? "bg-[var(--accent-gold)]/10 border-[var(--accent-gold)] text-[var(--accent-gold)]" : "bg-slate-50 border-slate-200 text-slate-400"
                          )}>
                            {item.matches || 0}
                          </div>
                       </div>
                     </td>
                     <td className="px-6 py-6">
                       <div className="flex justify-end gap-3 transition-opacity">
                         <button className="p-2 border border-[var(--border-strong)] hover:bg-[var(--ink-primary)] hover:text-white transition-all text-[var(--ink-secondary)]" title="Ver Historial">
                           <History className="w-3.5 h-3.5" />
                         </button>
                         <button 
                          onClick={() => onDelete(item.id)}
                          className="p-2 border border-red-100 hover:bg-red-600 hover:text-white transition-all text-red-400" 
                          title="Eliminar Seguimiento"
                         >
                           <Trash2 className="w-3.5 h-3.5" />
                         </button>
                       </div>
                     </td>
                   </tr>
                 ))
               )}
             </tbody>
           </table>
        </div>
        
        <div className="bg-[var(--ink-primary)] p-6 md:p-8 text-white flex flex-col sm:flex-row items-center justify-between shadow-2xl relative overflow-hidden gap-6">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/binding-dark.png')] opacity-10" />
          <div className="relative z-10 flex flex-col gap-1 text-center sm:text-left">
             <div className="flex items-center justify-center sm:justify-start gap-2 text-[var(--accent-gold)] uppercase tracking-[0.3em] font-bold text-[9px] mb-1">
                <Shield className="w-3.5 h-3.5" /> Certificación Gazette Yucatán
             </div>
             <p className="text-[10px] md:text-xs text-slate-300 leading-relaxed max-w-md">
               Los datos visualizados en este panel provienen de la indexación oficial diaria. Cualquier discrepancia debe ser validada contra el tomo físico correspondiente.
             </p>
          </div>
          <button className="relative z-10 group px-6 py-2.5 border border-white/20 text-[9px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-[var(--ink-primary)] transition-all flex items-center justify-center gap-3 w-full sm:w-auto">
             Imprimir Reporte de Radar <ExternalLink className="w-3 h-3 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
