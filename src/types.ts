export interface User {
  id: string;
  full_name: string;
  email: string;
}

export interface GazetteEntry {
  id: string;
  titulo: string;
  tipo: string;
  fecha_publicacion: string;
  expediente: string;
  juzgado: string;
  partes?: string[];
  contenido: string;
  score?: number;
  match_reasons?: string[];
}

export interface WatchlistItem {
  id: string;
  tipo: 'persona' | 'expediente' | 'juzgado';
  valor: string;
  notas?: string;
  matches?: number;
  last_match_date?: string;
}

export interface Analysis {
  id: string;
  titulo: string;
  tipo: string;
  created_at: string;
  analisis: string;
}

export interface DocumentReview {
  filename: string;
  analysis: string;
  extracted_chars: number;
}
