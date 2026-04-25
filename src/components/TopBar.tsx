import React, { useState } from "react";
import { User, LogOut, Search, Radar, BookOpen, ShieldCheck, Bell, HelpCircle, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopBarProps {
  activeView: string;
  onChangeView: (view: string) => void;
  user: any;
  onLogout: () => void;
  onToggleNotifications: () => void;
  onToggleHelp: () => void;
  unreadCount: number;
}

const navItems = [
  { id: "dashboard", label: "Buscador", icon: Search },
  { id: "seguimiento", label: "Seguimiento", icon: Radar },
  { id: "analisis", label: "Estrategia IA", icon: BookOpen },
];

export default function TopBar({ 
  activeView, 
  onChangeView, 
  user, 
  onLogout,
  onToggleNotifications,
  onToggleHelp,
  unreadCount
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[var(--border-light)] bg-white/80 backdrop-blur-md px-4 py-3 md:px-6 md:py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="bg-[var(--ink-primary)] p-1.5 md:p-2 rounded-sm rotate-45 shadow-lg">
            <BookOpen className="w-5 h-5 md:w-6 md:h-6 text-white -rotate-45" />
          </div>
          <div>
            <h1 className="text-lg md:text-2xl tracking-tighter text-[var(--ink-primary)] leading-none font-serif font-bold uppercase">
              Abogado <span className="hidden sm:inline">Virtual</span> <span className="text-[var(--accent-gold)]">Yucatán</span>
            </h1>
            <p className="text-[8px] md:text-[10px] uppercase tracking-[0.1em] md:tracking-[0.2em] font-sans font-bold text-[var(--ink-muted)] mt-0.5">
              Plataforma Institucional <span className="hidden sm:inline">de Inteligencia Jurídica</span>
            </p>
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-sm font-medium tracking-wide transition-all rounded-sm",
                activeView === item.id
                  ? "bg-[var(--bg-secondary)] text-[var(--ink-primary)] border-b-2 border-[var(--accent-gold)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-primary)]"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-6">
          <div className="flex items-center gap-1 md:gap-2 mr-0 md:mr-2">
            <button
              onClick={onToggleHelp}
              className="p-2 rounded-full border border-[var(--border-light)] hover:bg-[var(--bg-secondary)] transition-all group lg:hidden"
              title="Ayuda y Términos"
            >
              <HelpCircle className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]" />
            </button>
            <button
              onClick={onToggleHelp}
              className="hidden lg:block p-2.5 rounded-full border border-[var(--border-light)] hover:bg-[var(--bg-secondary)] transition-all group"
              title="Ayuda y Términos"
            >
              <HelpCircle className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]" />
            </button>
            
            <button
              onClick={onToggleNotifications}
              className="p-2 lg:p-2.5 rounded-full border border-[var(--border-light)] hover:bg-[var(--bg-secondary)] transition-all group relative"
              title="Notificaciones"
            >
              <Bell className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)]" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 lg:top-0 lg:right-0 w-4 h-4 bg-[var(--error)] text-white text-[8px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </button>
          </div>

          <div className="hidden md:flex flex-col items-end mr-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-[var(--ink-primary)] lowercase">{user?.full_name || "Usuario"}</span>
              <ShieldCheck className="w-3 h-3 text-[var(--accent-gold)]" />
            </div>
            <span className="text-[10px] text-[var(--ink-muted)] font-medium font-mono uppercase">{user?.email || "usuario@correo.com"}</span>
          </div>
          
          <button
            onClick={onLogout}
            className="hidden lg:flex p-2.5 rounded-full border border-[var(--border-light)] hover:bg-[var(--error)] hover:text-white transition-all group"
            title="Cerrar Sesión"
          >
            <LogOut className="w-4 h-4" />
          </button>
          
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full border border-[var(--border-light)] hover:bg-[var(--bg-secondary)] transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[var(--ink-primary)]" /> : <Menu className="w-5 h-5 text-[var(--ink-primary)]" />}
          </button>
        </div>
      </header>
      
      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] z-40 bg-white shadow-xl flex flex-col p-4 animate-in slide-in-from-top-2">
          <nav className="flex flex-col gap-2 mb-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onChangeView(item.id);
                  setMobileMenuOpen(false);
                }}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 text-lg font-medium tracking-wide transition-all rounded-sm",
                  activeView === item.id
                    ? "bg-[var(--bg-secondary)] text-[var(--ink-primary)] border-l-4 border-l-[var(--accent-gold)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-primary)]"
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="mt-auto border-t border-[var(--border-light)] pt-6">
             <div className="flex flex-col mb-6">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="text-sm font-bold text-[var(--ink-primary)] lowercase">{user?.full_name || "Usuario"}</span>
                <ShieldCheck className="w-4 h-4 text-[var(--accent-gold)]" />
              </div>
              <span className="text-xs text-[var(--ink-muted)] font-medium font-mono uppercase">{user?.email || "usuario@correo.com"}</span>
            </div>
            
            <button
              onClick={() => {
                onLogout();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded border border-[var(--error)] text-[var(--error)] font-bold uppercase tracking-wider text-sm hover:bg-[var(--error)] hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Cerrar Sesión
            </button>
          </div>
        </div>
      )}
    </>
  );
}

