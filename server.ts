import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/auth/login", (req, res) => {
    res.json({
      access_token: "fake-jwt",
      user: { id: "u1", full_name: "Lic. Arturo Emiliano H.", email: req.body.email || "arturoemilianoh@gmail.com" }
    });
  });

  app.get("/api/auth/me", (req, res) => {
    res.json({ id: "u1", full_name: "Lic. Arturo Emiliano H.", email: "arturoemilianoh@gmail.com" });
  });

  app.post("/api/auth/logout", (req, res) => {
    res.json({ status: "ok" });
  });

  const MOCK_DATA = [
    {
      id: 'e1',
      titulo: 'EDICTO DE REMATE JUDICIAL - SEDE MÉRIDA',
      tipo: 'Civil',
      fecha_publicacion: '2026-04-24',
      expediente: '00892/2024',
      juzgado: 'Juzgado Segundo de lo Civil',
      contenido: 'Se convoca a postores para el remate en pública subasta del bien inmueble ubicado en Fracc. Las Américas...',
      partes: ['Constructora Yucatán S.A.', 'Inmobiliaria del Sureste'],
      match_reasons: ['Remate localizado', 'Acto Civil']
    },
    {
      id: 'e2',
      titulo: 'SENTENCIA DEFINITIVA ALIMENTOS',
      tipo: 'Familiar',
      fecha_publicacion: '2026-04-23',
      expediente: '0123/25',
      juzgado: 'Juzgado Tercero Familiar',
      contenido: 'Se declara procedente la acción de fijación de pensión alimenticia definitiva a favor de los menores...',
      partes: ['Elena García Tun', 'Roberto Pérez May'],
      match_reasons: ['Coincidencia de partes', 'Ceros normalizados']
    }
  ];

  app.get("/api/gazette/latest/feed", (req, res) => {
    res.json(MOCK_DATA);
  });

  app.post("/api/search", (req, res) => {
    const filters = req.body;
    const results = MOCK_DATA.filter(item => {
      if (filters.nombre && !item.partes.some(p => p.toLowerCase().includes(filters.nombre.toLowerCase()))) return false;
      if (filters.expediente && !item.expediente.includes(filters.expediente)) return false;
      return true;
    }).map(item => ({ ...item, score: 85 + Math.random() * 15 }));
    
    res.json(results);
  });

  app.get("/api/watchlist", (req, res) => {
    res.json([
      { id: 'w1', tipo: 'persona', valor: 'Pérez May', matches: 2, last_match_date: '2026-04-24' },
      { id: 'w2', tipo: 'expediente', valor: '00892/2024', matches: 1, last_match_date: '2026-04-24' }
    ]);
  });

  app.post("/api/watchlist", (req, res) => {
    res.json({ status: "ok", id: Math.random().toString() });
  });

  app.delete("/api/watchlist/:id", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/notifications/run-watchlist-check", (req, res) => {
    res.json({ new_matches: 0 });
  });

  app.get("/api/notifications/check", (req, res) => {
    res.json({ new_matches: 0 });
  });

  // Vite Server for Frontend
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
