import { User, GazetteEntry, WatchlistItem, Analysis, DocumentReview } from '../types';

// Mock data generator
export const MOCK_USER: User = {
  id: 'u1',
  full_name: 'Lic. Arturo Emiliano H.',
  email: 'arturoemilianoh@gmail.com',
};

export const MOCK_FEED: GazetteEntry[] = [
  {
    id: 'e1',
    titulo: 'ACTO DE DIVORCIO INTESTAMENTARIO',
    tipo: 'Familiar',
    fecha_publicacion: '2026-04-24',
    expediente: '00542/2025',
    juzgado: 'Juzgado Tercero de lo Familiar',
    contenido: 'Se notifica a las partes sobre el inicio del proceso de liquidación de bienes...',
    partes: ['Juan Perez May', 'Maria Garcia Tun'],
  },
  {
    id: 'e2',
    titulo: 'PROCESO MERCANTIL POR TÍTULO DE CRÉDITO',
    tipo: 'Mercantil',
    fecha_publicacion: '2026-04-23',
    expediente: '0123/24',
    juzgado: 'Juzgado Primero Civil de Mérida',
    contenido: 'Orden de embargo preventivo sobre bienes inmuebles localizados en la zona norte...',
    partes: ['Banco del Sureste', 'Constructora Peninsula'],
    score: 95,
    match_reasons: ['Coincidencia de expediente', 'Ceros normalizados'],
  }
];

export const mockApi = {
  login: async () => ({ user: MOCK_USER, token: 'fake-jwt' }),
  getMe: async () => MOCK_USER,
  search: async (filters: any) => MOCK_FEED.map(e => ({ ...e, score: Math.random() * 100 })),
  getLatestFeed: async () => MOCK_FEED,
  getWatchlist: async (): Promise<WatchlistItem[]> => [
    { id: 'w1', tipo: 'persona', valor: 'Juan Perez', matches: 3, last_match_date: '2026-04-24' }
  ],
  requestOpinion: async (id: string) => "La naturaleza jurídica de este acto es de carácter familiar. Se recomienda interponer el recurso de apelación dentro de los 5 días hábiles debido a la omisión en la notificación...",
  deepAnalyze: async (data: any): Promise<Analysis> => ({
    id: 'a1',
    titulo: data.titulo_caso || 'Análisis de Caso',
    tipo: data.tipo_caso,
    created_at: new Date().toISOString(),
    analisis: "# Resumen Ejecutivo\nCaso complejo con alta probabilidad de éxito...\n\n# Fundamentos\nArt. 123 del CPC Yucatán..."
  })
};
