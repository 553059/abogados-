import React from "react";
import { Bell, X, Info, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Notification {
  id: string;
  type: "info" | "success" | "error";
  text: string;
  time: Date;
  read: boolean;
}

interface NotificationCenterProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  onClearAll: () => void;
  onMarkAsRead: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function NotificationCenter({
  notifications,
  onDismiss,
  onClearAll,
  onMarkAsRead,
  isOpen,
  onClose
}: NotificationCenterProps) {
  if (!isOpen) return null;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="absolute top-16 right-0 sm:right-6 w-full sm:w-96 max-w-none sm:max-w-md bg-white border border-[var(--border-light)] shadow-2xl z-[60] animate-in fade-in slide-in-from-top-2 duration-300 flex flex-col max-h-[80vh]">
      <div className="p-4 border-b border-[var(--border-light)] flex items-center justify-between bg-[var(--bg-secondary)]">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[var(--accent-gold)]" />
          <h3 className="text-xs font-bold uppercase tracking-widest text-[var(--ink-primary)]">Centro de Notificaciones</h3>
        </div>
        <div className="flex items-center gap-4">
          {notifications.length > 0 && (
            <button 
              onClick={onClearAll}
              className="text-[9px] font-bold uppercase tracking-tighter text-[var(--ink-muted)] hover:text-[var(--error)] transition-colors"
            >
              Borrar Todo
            </button>
          )}
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-sm transition-colors">
            <X className="w-4 h-4 text-[var(--ink-muted)]" />
          </button>
        </div>
      </div>

      <div className="overflow-y-auto flex-1">
        {notifications.length === 0 ? (
          <div className="p-6 md:p-12 text-center text-balance">
            <Clock className="w-8 h-8 text-slate-100 mx-auto mb-3" />
            <p className="text-[11px] font-serif italic text-[var(--ink-muted)]">No hay mensajes recientes en el sistema.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {notifications.map((n) => (
              <div 
                key={n.id} 
                className={cn(
                  "p-4 transition-colors relative group",
                  n.read ? "opacity-60 bg-white" : "bg-slate-50/50"
                )}
                onMouseEnter={() => !n.read && onMarkAsRead(n.id)}
              >
                {!n.read && (
                   <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--accent-gold)]" />
                )}
                <div className="flex gap-3">
                  <div className="mt-0.5">
                    {n.type === "info" && <Info className="w-4 h-4 text-blue-500" />}
                    {n.type === "success" && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                    {n.type === "error" && <AlertCircle className="w-4 h-4 text-rose-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-[var(--ink-primary)] leading-relaxed font-medium">{n.text}</p>
                    <span className="text-[9px] text-[var(--ink-muted)] font-mono uppercase mt-1 block">
                      {n.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <button 
                    onClick={() => onDismiss(n.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-slate-200 rounded-sm"
                  >
                    <X className="w-3 h-3 text-slate-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-[var(--border-light)] bg-slate-50 text-center">
        <p className="text-[9px] uppercase tracking-widest text-[var(--ink-muted)] font-bold">
          Sistema de Alerta Institucional
        </p>
      </div>
    </div>
  );
}
