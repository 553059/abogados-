import React from "react";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusBannerProps {
  notice: { type: 'success' | 'error' | 'info'; text: string } | null;
  onClear: () => void;
}

export default function StatusBanner({ notice, onClear }: StatusBannerProps) {
  if (!notice) return null;

  const config = {
    success: { icon: CheckCircle, class: "bg-green-50 text-green-800 border-green-200" },
    error: { icon: AlertCircle, class: "bg-red-50 text-red-800 border-red-200" },
    info: { icon: Info, class: "bg-blue-50 text-blue-800 border-blue-200" },
  };

  const { icon: Icon, class: className } = config[notice.type];

  return (
    <div className={cn("fixed top-24 left-1/2 -translate-x-1/2 z-[100] px-4 py-3 border shadow-xl flex items-center gap-4 w-[calc(100vw-2rem)] sm:w-auto sm:min-w-[320px] rounded-none animate-in fade-in slide-in-from-top-4 duration-300", className)}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span className="text-xs font-bold uppercase tracking-widest flex-1">{notice.text}</span>
      <button onClick={onClear} className="p-1 hover:bg-black/5">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
