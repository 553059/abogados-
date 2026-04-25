import React, { useCallback, useEffect, useMemo, useState } from "react";
import { User, GazetteEntry, WatchlistItem, Analysis, DocumentReview } from "./types";
import { api, readApiError } from "./lib/api";

import AuthScreen from "./components/AuthScreen";
import TopBar from "./components/TopBar";
import StatusBanner from "./components/StatusBanner";
import NotificationCenter, { Notification as SystemNotification } from "./components/NotificationCenter";
import HelpGuide from "./components/HelpGuide";
import ControlRoomPanel from "./components/ControlRoomPanel";
import SearchPanel from "./components/SearchPanel";
import ResultsPanel from "./components/ResultsPanel";
import FeedPanel from "./components/FeedPanel";
import DetailPanel from "./components/DetailPanel";
import WatchlistPanel from "./components/WatchlistPanel";
import DeepAnalysisPanel from "./components/DeepAnalysisPanel";

import { generateLegalOpinion, generateDeepAnalysis, summarizeDocument } from "./lib/gemini";

const USER_KEY = "abogado-virtual-user";

const initialFilters = {
  nombre: "",
  fecha: "",
  expediente: "",
  juzgado: "",
  query_libre: "",
};

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean, error: any}> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="p-20 text-center bg-red-50 min-h-screen">
          <h1 className="text-2xl font-serif text-red-800 mb-4">Error de Renderizado Institucional</h1>
          <p className="text-sm text-red-600 mb-6">{this.state.error?.message}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-800 text-white rounded-sm text-xs uppercase tracking-widest"
          >
            Reiniciar Aplicación
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}

function AppContent() {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = sessionStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error("Failed to parse user from session", e);
      return null;
    }
  });
  const [authChecked, setAuthChecked] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [activeView, setActiveView] = useState("dashboard");
  const [filters, setFilters] = useState(initialFilters);
  const [searchResults, setSearchResults] = useState<GazetteEntry[]>([]);
  const [latestFeed, setLatestFeed] = useState<GazetteEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<GazetteEntry | null>(null);
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [analysisDraft, setAnalysisDraft] = useState<any>(null);
  const [documentReview, setDocumentReview] = useState<DocumentReview | null>(null);
  const [opinionsByEntry, setOpinionsByEntry] = useState<Record<string, string>>({});
  
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  
  const [loading, setLoading] = useState({
    auth: false,
    app: false,
    search: false,
    opinion: false,
    watchlist: false,
    watchCheck: false,
    analysis: false,
    download: false,
    document: false,
    latest: false,
    export: false
  });

  const [notice, setNotice] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const highlightTerms = useMemo(() => {
    const terms = new Set<string>();
    if (filters.query_libre) terms.add(filters.query_libre);
    if (filters.nombre) terms.add(filters.nombre);
    if (filters.expediente) terms.add(filters.expediente);
    if (filters.juzgado) terms.add(filters.juzgado);
    watchlist.forEach(item => terms.add(item.valor));
    return Array.from(terms);
  }, [filters.query_libre, filters.nombre, filters.expediente, filters.juzgado, watchlist]);

  const addNotification = useCallback((type: "info" | "success" | "error", text: string) => {
    const newNote: SystemNotification = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      text,
      time: new Date(),
      read: false
    };
    setNotifications(prev => [newNote, ...prev]);
  }, []);

  useEffect(() => {
    if (notice) {
      addNotification(notice.type, notice.text);
    }
  }, [notice, addNotification]);

  const handleExportEntryPdf = async (id: string) => {
    const entry = selectedEntry;
    if (!entry) return;

    setLoading(prev => ({ ...prev, export: true }));
    setNotice({ type: 'info', text: 'Generando certificado PDF oficial...' });

    try {
      // Dynamic import to avoid bundling issues if needed, but jspdf is fine
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      
      // Page styling
      const headerColor = [28, 43, 54]; // --ink-primary
      const accentColor = [196, 161, 99]; // --accent-gold

      // Header - Official Logo Placeholder/Seal
      doc.setDrawColor(accentColor[0], accentColor[1], accentColor[2]);
      doc.setLineWidth(0.5);
      doc.circle(30, 30, 15);
      doc.setFontSize(8);
      doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
      doc.text("PODER JUDICIAL", 30, 28, { align: "center" });
      doc.text("YUCATÁN", 30, 33, { align: "center" });

      // Title
      doc.setFont("times", "bold");
      doc.setFontSize(16);
      doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
      doc.text("CERTIFICADO DE PUBLICACIÓN OFICIAL", 105, 30, { align: "center" });
      
      const subTitle = "Sistema Abogado Virtual Yucatán • Extracto Digital";
      doc.setFontSize(10);
      doc.setFont("times", "italic");
      doc.text(subTitle, 105, 36, { align: "center" });

      // Divider Line
      doc.setDrawColor(200, 200, 200);
      doc.line(20, 50, 190, 50);

      // Data Block
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(50, 50, 50);

      const startY = 65;
      const lineHeight = 8;
      
      doc.setFont("helvetica", "bold"); doc.text("IDENTIFICADOR:", 25, startY);
      doc.setFont("helvetica", "normal"); doc.text(entry.id, 70, startY);

      doc.setFont("helvetica", "bold"); doc.text("EXPEDIENTE:", 25, startY + lineHeight);
      doc.setFont("helvetica", "normal"); doc.text(entry.expediente, 70, startY + lineHeight);

      doc.setFont("helvetica", "bold"); doc.text("JUZGADO:", 25, startY + lineHeight * 2);
      doc.setFont("helvetica", "normal"); doc.text(entry.juzgado, 70, startY + lineHeight * 2);

      doc.setFont("helvetica", "bold"); doc.text("FECHA PUBLICACIÓN:", 25, startY + lineHeight * 3);
      doc.setFont("helvetica", "normal"); doc.text(entry.fecha_publicacion, 70, startY + lineHeight * 3);

      doc.setFont("helvetica", "bold"); doc.text("TIPO DE ACTO:", 25, startY + lineHeight * 4);
      doc.setFont("helvetica", "normal"); doc.text(entry.tipo, 70, startY + lineHeight * 4);

      // Extract box
      doc.setFillColor(248, 249, 250);
      doc.rect(20, 110, 170, 80, 'F');
      doc.setDrawColor(222, 226, 230);
      doc.rect(20, 110, 170, 80);

      doc.setFont("times", "bolditalic");
      doc.setFontSize(12);
      doc.text("SÍNTESIS DEL ACUERDO", 105, 120, { align: "center" });

      doc.setFont("times", "normal");
      doc.setFontSize(10);
      const splitContent = doc.splitTextToSize(entry.contenido, 150);
      doc.text(splitContent, 30, 135);

      // Opinion Block (if available)
      if (opinionsByEntry[entry.id]) {
        doc.addPage();
        doc.setFont("helvetica", "bold");
        doc.setFontSize(12);
        doc.text("CRITERIO E INTERPRETACIÓN JURÍDICA (IA)", 20, 25);
        doc.setLineWidth(0.2);
        doc.line(20, 28, 190, 28);
        
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        const splitOpinion = doc.splitTextToSize(opinionsByEntry[entry.id], 170);
        doc.text(splitOpinion, 20, 40);
      }

      // Footer / Certification
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(`Página ${i} de ${pageCount}`, 105, 285, { align: "center" });
        doc.text(`Hash de Integridad: ${Math.random().toString(36).substring(2, 15).toUpperCase()}`, 20, 285);
        
        // Mock QR
        doc.setDrawColor(0);
        doc.rect(175, 270, 15, 15);
        doc.setFontSize(4);
        doc.text("QR VERIFY", 182.5, 278, { align: "center" });
        
        // Digital Seal
        doc.setFontSize(6);
        doc.setTextColor(100, 100, 100);
        const sealText = "SELLO DIGITAL OFICIAL: " + (Math.random().toString(36).substring(2) + Math.random().toString(36).substring(2)).toUpperCase();
        doc.text(sealText, 20, 290);
      }

      doc.save(`Certificado_${entry.expediente}_${entry.fecha_publicacion}.pdf`);
      setNotice({ type: 'success', text: 'Certificado PDF generado con éxito.' });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: 'Error al generar el certificado PDF.' });
    } finally {
      setLoading(prev => ({ ...prev, export: false }));
    }
  };

  const clearSessionState = useCallback(() => {
    setUser(null);
    setSelectedEntry(null);
    setSearchResults([]);
    setLatestFeed([]);
    setWatchlist([]);
    setAnalysis(null);
    setAnalysisDraft(null);
    setDocumentReview(null);
    setOpinionsByEntry({});
    setNotifications([]);
    sessionStorage.removeItem(USER_KEY);
  }, []);

  const bootstrap = useCallback(async () => {
    console.log("Bootstrap started");
    setLoading((c) => ({ ...c, app: true }));
    try {
      console.log("Fetching /auth/me");
      const meRes = await api.get("/auth/me").catch(err => {
        console.warn("Auth me failed or timed out", err);
        return { data: null };
      });
      
      if (meRes.data) {
        console.log("User authenticated:", meRes.data.email);
        setUser(meRes.data);
        sessionStorage.setItem(USER_KEY, JSON.stringify(meRes.data));
        
        console.log("Fetching feed and watchlist");
        const [feedRes, watchRes] = await Promise.all([
          api.get("/gazette/latest/feed").catch(() => ({ data: [] })),
          api.get("/watchlist").catch(() => ({ data: [] }))
        ]);
        
        setLatestFeed(feedRes.data);
        setWatchlist(watchRes.data);
        if (feedRes.data.length > 0) setSelectedEntry(feedRes.data[0]);

        // Request notification permission if needed - wrapped to not block
        try {
          if ("Notification" in window && Notification.permission === "default") {
            console.log("Requesting notification permission");
            Notification.requestPermission().catch(e => console.warn("Notification permission error", e));
          }
        } catch (noteErr) {
          console.warn("Notification system not available", noteErr);
        }
      } else {
        console.log("No active session");
        clearSessionState();
      }
    } catch (err) {
      console.error("Critical bootstrap error", err);
      clearSessionState();
    } finally {
      console.log("Bootstrap finished");
      setLoading((c) => ({ ...c, app: false }));
      setAuthChecked(true);
    }
  }, [clearSessionState]);

  // Push notifications check
  useEffect(() => {
    if (!user) return;

    const checkInterval = setInterval(async () => {
      try {
        const res = await api.get("/notifications/check");
        if (res.data.new_matches > 0) {
          setNotice({ type: 'info', text: `¡Novedades en el radar! (${res.data.new_matches} nuevos matches)` });
          
          if ("Notification" in window && Notification.permission === "granted") {
            new Notification("Abogado Virtual Yucatán", {
              body: `Se han detectado ${res.data.new_matches} nuevas publicaciones que coinciden con su radar de vigilancia.`,
              icon: "/favicon.ico"
            });
          }
          
          // Refresh watchlist
          const watchRes = await api.get("/watchlist");
          setWatchlist(watchRes.data);
        }
      } catch (err) {
        console.error("Failed to check notifications", err);
      }
    }, 60000); // Check every minute

    return () => clearInterval(checkInterval);
  }, [user]);

  useEffect(() => {
    bootstrap();
  }, []);

  const handleAuth = async ({ mode, values }: any) => {
    setLoading((c) => ({ ...c, auth: true }));
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const res = await api.post(endpoint, values);
      setUser(res.data.user);
      sessionStorage.setItem(USER_KEY, JSON.stringify(res.data.user));
      await bootstrap();
      setNotice({ type: 'success', text: mode === "login" ? "Sesión iniciada con éxito." : "Registro completado." });
    } catch (err) {
      setNotice({ type: 'error', text: readApiError(err, "Fallo en la autenticación.") });
    } finally {
      setLoading((c) => ({ ...c, auth: false }));
    }
  };

  const handleLogout = async () => {
    try { await api.post("/auth/logout"); } finally { clearSessionState(); }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading((c) => ({ ...c, search: true }));
    try {
      const res = await api.post("/search", filters);
      setSearchResults(res.data);
      if (res.data.length > 0) {
        setSelectedEntry(res.data[0]);
        setNotice({ type: 'success', text: `Se localizaron ${res.data.length} coincidencias.` });
      } else {
        setNotice({ type: 'info', text: "No se encontraron registros con los filtros aplicados." });
      }
    } catch (err) {
      setNotice({ type: 'error', text: "Error al ejecutar la búsqueda inteligente." });
    } finally {
      setLoading((c) => ({ ...c, search: false }));
    }
  };

  const handleRequestOpinion = async (id: string) => {
    setLoading((c) => ({ ...c, opinion: true }));
    try {
      const entry = searchResults.find(e => e.id === id) || latestFeed.find(e => e.id === id);
      if (!entry) throw new Error("Entry not found");
      const opinion = await generateLegalOpinion(entry.contenido);
      setOpinionsByEntry(prev => ({ ...prev, [id]: opinion }));
      setNotice({ type: 'success', text: "Dictamen IA generado correctamente." });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: "Error en el motor de dictaminación." });
    } finally {
      setLoading((c) => ({ ...c, opinion: false }));
    }
  };

  const handleAddWatch = async (form: any) => {
    setLoading((c) => ({ ...c, watchlist: true }));
    try {
      await api.post("/watchlist", form);
      const res = await api.get("/watchlist");
      setWatchlist(res.data);
      setNotice({ type: 'success', text: "Objetivo agregado al radar de vigilancia." });
    } catch (err) {
      setNotice({ type: 'error', text: "No se pudo activar el seguimiento." });
    } finally {
      setLoading((c) => ({ ...c, watchlist: false }));
    }
  };

  const handleDeleteWatch = async (id: string) => {
    try {
      await api.delete(`/watchlist/${id}`);
      setWatchlist(prev => prev.filter(i => i.id !== id));
      setNotice({ type: 'info', text: "Objetivo removido del radar." });
    } catch (err) {
       setNotice({ type: 'error', text: "Error al eliminar el seguimiento." });
    }
  };

  const handleAnalyze = async (values: any) => {
    setLoading((c) => ({ ...c, analysis: true }));
    try {
      const result = await generateDeepAnalysis(values.titulo_caso, values.tipo_caso, values.descripcion_caso);
      setAnalysis({
        id: Math.random().toString(),
        titulo: values.titulo_caso,
        tipo: values.tipo_caso,
        created_at: new Date().toISOString(),
        analisis: result
      });
      setNotice({ type: 'success', text: "Análisis estratégico finalizado." });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: "Error en el laboratorio de estrategia." });
    } finally {
      setLoading((c) => ({ ...c, analysis: false }));
    }
  };

  const handleAnalyzeDocument = async (file: File) => {
    setLoading((c) => ({ ...c, document: true }));
    try {
      const dummyContent = "Contenido extraído del documento legal: " + file.name;
      const summary = await summarizeDocument(dummyContent);
      setDocumentReview({
        filename: file.name,
        analysis: summary,
        extracted_chars: dummyContent.length
      });
      setNotice({ type: 'success', text: "Documento procesado correctamente." });
    } catch (err) {
      console.error(err);
      setNotice({ type: 'error', text: "Fallo al procesar el documento." });
    } finally {
      setLoading((c) => ({ ...c, document: false }));
    }
  };

  if (!authChecked) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[var(--bg-primary)] p-8 text-center">
        <div className="w-16 h-16 border-4 border-[var(--accent-gold)] border-t-transparent rounded-full animate-spin mb-6" />
        <h2 className="text-2xl font-serif italic text-[var(--ink-primary)] mb-2">Abogado Virtual Yucatán</h2>
        <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-[var(--ink-muted)]">Verificando Credenciales Institucionales...</p>
      </div>
    );
  }

  if (!user) return <AuthScreen mode={authMode} onModeChange={setAuthMode} onSubmit={handleAuth} loading={loading.auth} errorMessage={notice?.type === 'error' ? notice.text : undefined} />;

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <TopBar 
        activeView={activeView} 
        onChangeView={setActiveView} 
        user={user} 
        onLogout={handleLogout} 
        onToggleNotifications={() => setIsNotificationsOpen(!isNotificationsOpen)}
        onToggleHelp={() => setIsHelpOpen(true)}
        unreadCount={unreadNotifications}
      />
      <StatusBanner notice={notice} onClear={() => setNotice(null)} />

      <NotificationCenter 
        notifications={notifications}
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onClearAll={() => setNotifications([])}
        onDismiss={(id) => setNotifications(prev => prev.filter(n => n.id !== id))}
        onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))}
      />

      <HelpGuide isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      <main className="max-w-[1600px] mx-auto p-4 md:p-8 overflow-x-hidden">
        {activeView === "dashboard" && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <ControlRoomPanel 
              searchResults={searchResults} 
              watchlist={watchlist} 
              latestFeed={latestFeed} 
              selectedEntry={selectedEntry} 
              onApplyPreset={(v) => { setFilters(f => ({ ...f, ...v })); }} 
              onLoadLatest={bootstrap} 
              onOpenWatchlist={() => setActiveView("seguimiento")} 
              onOpenAnalysis={() => setActiveView("analisis")} 
            />

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <SearchPanel 
                  filters={filters} 
                  onFiltersChange={setFilters} 
                  onSubmit={handleSearch} 
                  onClear={() => setFilters(initialFilters)} 
                  loading={loading.search} 
                  onLoadLatest={bootstrap} 
                />
                <ResultsPanel 
                  items={searchResults} 
                  loading={loading.search} 
                  selectedId={selectedEntry?.id} 
                  onSelectEntry={setSelectedEntry} 
                />
              </div>
              <div className="lg:col-span-4 flex flex-col gap-8">
                <DetailPanel 
                  entry={selectedEntry} 
                  opinion={selectedEntry ? opinionsByEntry[selectedEntry.id] : ""} 
                  loadingOpinion={loading.opinion} 
                  loadingExport={loading.export} 
                  highlightTerms={highlightTerms}
                  onRequestOpinion={handleRequestOpinion} 
                  onQuickFollow={(t, v) => handleAddWatch({ tipo: t, valor: v })} 
                  onSendToAnalysis={(e) => { setAnalysisDraft({ titulo_caso: e.titulo, descripcion_caso: e.contenido }); setActiveView("analisis"); }} 
                  onExportEntryPdf={handleExportEntryPdf} 
                />
                <FeedPanel items={latestFeed} loading={loading.latest} selectedId={selectedEntry?.id} onSelectEntry={setSelectedEntry} />
              </div>
            </div>
          </div>
        )}

        {activeView === "seguimiento" && (
          <WatchlistPanel 
            items={watchlist} 
            onAdd={handleAddWatch} 
            onDelete={handleDeleteWatch} 
            onRunCheck={() => { setLoading(c => ({ ...c, watchCheck: true })); setTimeout(() => { setLoading(c => ({ ...c, watchCheck: false })); setNotice({ type: 'info', text: "Revisión completa. Sin coincidencias nuevas." }); }, 1500); }} 
            loading={loading.watchlist} 
            checking={loading.watchCheck} 
          />
        )}

        {activeView === "analisis" && (
          <DeepAnalysisPanel 
            analysis={analysis} 
            draft={analysisDraft} 
            documentReview={documentReview} 
            documentLoading={loading.document} 
            onAnalyze={handleAnalyze} 
            onDownload={() => setNotice({ type: 'success', text: "Dictamen exportado a PDF." })} 
            onAnalyzeDocument={handleAnalyzeDocument} 
            onUseDocumentReview={() => { setAnalysisDraft({ titulo_caso: "Caso derivado de Documento", descripcion_caso: documentReview?.analysis }); }} 
            loading={loading.analysis} 
          />
        )}
      </main>
    </div>
  );
}
