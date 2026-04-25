import React, { useState } from "react";
import { Shield, Mail, Lock, User as UserIcon, ArrowRight, Gavel } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthScreenProps {
  mode: "login" | "register";
  onModeChange: (mode: "login" | "register") => void;
  onSubmit: (data: { mode: string; values: any }) => void;
  loading: boolean;
  errorMessage?: string;
}

export default function AuthScreen({ mode, onModeChange, onSubmit, loading, errorMessage }: AuthScreenProps) {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  const isLogin = mode === "login";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ mode, values: form });
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[var(--bg-primary)]">
      {/* Visual Side */}
      <div className="relative hidden lg:block overflow-hidden bg-[var(--ink-primary)]">
        <div className="absolute inset-0 z-10 bg-[var(--ink-primary)]/70 mix-blend-multiply" />
        <img
          src="https://images.unsplash.com/photo-1775144657610-9a6f171e522f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200"
          alt="Superior Court of Yucatan"
          className="absolute inset-0 object-cover w-full h-full opacity-60 scale-110"
          referrerPolicy="no-referrer"
        />
        
        <div className="relative z-20 h-full p-16 flex flex-col justify-between text-white">
          <div className="flex items-center gap-3">
            <Gavel className="w-10 h-10 text-[var(--accent-gold)]" />
            <h1 className="text-3xl font-serif tracking-tighter">Abogado Virtual <span className="text-[var(--accent-gold)] italic">Yucatán</span></h1>
          </div>

          <div className="max-w-md">
            <div>
              <h2 className="text-5xl font-serif mb-6 leading-[0.95] tracking-tighter">
                Excelencia Juridica impulsada por Inteligencia.
              </h2>
              <p className="text-lg text-slate-300 font-sans leading-relaxed mb-8">
                Acceda a las publicaciones oficiales del Diario del Estado con análisis instantáneo y seguimiento inteligente de expedientes.
              </p>
              
              <div className="space-y-4">
                {[
                  "Monitoreo diario del Diario Oficial",
                  "Análisis profundo de casos complejos",
                  "Opinión jurídica asistida por IA",
                  "Reportes certificados en PDF"
                ].map((txt, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-medium tracking-wide">
                    <div className="w-5 h-5 rounded-full bg-[var(--accent-gold)]/20 flex items-center justify-center border border-[var(--accent-gold)]/30">
                      <Shield className="w-3 h-3 text-[var(--accent-gold)]" />
                    </div>
                    {txt}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs uppercase tracking-[0.3em] font-mono text-[var(--accent-gold)] opacity-50">
            © 2026 Legal Ops Yucatán • Sistema de Alta Seguridad
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex flex-col justify-center items-center p-8 lg:p-24 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--bg-secondary)] rounded-full -mr-32 -mt-32 opacity-50 border border-[var(--border-strong)]" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[var(--bg-secondary)] rounded-full -ml-24 -mb-24 opacity-50 border border-[var(--border-strong)]" />

        <div className="w-full max-w-sm relative z-10">
          <div className="mb-12 text-center lg:text-left">
            <div className="inline-block px-3 py-1 mb-4 bg-[var(--bg-secondary)] border border-[var(--border-strong)] rounded-full text-[10px] uppercase tracking-widest font-bold text-[var(--accent-gold)]">
              {isLogin ? "Acceso Seguro" : "Registro de Letrados"}
            </div>
            <h3 className="text-4xl text-[var(--ink-primary)] mb-2 tracking-tighter italic">
              {isLogin ? "Bienvenido de nuevo" : "Únase a la red"}
            </h3>
            <p className="text-[var(--ink-secondary)] text-sm leading-relaxed">
              {isLogin 
                ? "Ingrese sus credenciales para acceder a su centro de mando jurídico." 
                : "Cree una cuenta profesional para comenzar el seguimiento de sus expedientes."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1.5 animate-in fade-in duration-300">
                <label className="text-xs font-bold font-mono tracking-widest uppercase text-[var(--ink-muted)] flex items-center gap-2">
                  <UserIcon className="w-3 h-3" /> Nombre Completo
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={form.full_name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-white border border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none rounded-none transition-all text-sm shadow-inner"
                  placeholder="Lic. Elena García Tun"
                  required
                />
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-bold font-mono tracking-widest uppercase text-[var(--ink-muted)] flex items-center gap-2">
                <Mail className="w-3 h-3" /> Correo Institucional
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none rounded-none transition-all text-sm shadow-inner"
                placeholder="elena.garcia@supremocorte.mx"
                required
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold font-mono tracking-widest uppercase text-[var(--ink-muted)] flex items-center gap-2">
                <Lock className="w-3 h-3" /> Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white border border-[var(--border-strong)] focus:border-[var(--accent-gold)] outline-none rounded-none transition-all text-sm shadow-inner"
                placeholder="••••••••••••"
                required
              />
            </div>

            {errorMessage && (
              <div className="p-3 bg-red-50 border border-red-100 text-red-600 text-xs font-medium rounded-sm">
                {errorMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full group bg-[var(--ink-primary)] text-white py-4 font-bold tracking-[0.2em] uppercase text-xs hover:bg-[var(--accent-gold-dark)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? "Verificando Identidad..." : (isLogin ? "Acceder al Panel" : "Registrar Cuenta")}
              {!loading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-[var(--border-light)] flex flex-col gap-4 text-center">
            <p className="text-sm text-[var(--ink-secondary)]">
              {isLogin ? "¿Aún no tiene acceso?" : "¿Ya posee una cuenta institucional?"}
              <button
                type="button"
                onClick={() => onModeChange(isLogin ? "register" : "login")}
                className="ml-2 font-bold text-[var(--accent-gold)] hover:text-[var(--accent-gold-dark)] transition-colors underline decoration-2 underline-offset-4"
              >
                {isLogin ? "Solicitar registro" : "Iniciar sesión"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
