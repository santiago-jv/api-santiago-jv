export const KNOWLEDGE_CATEGORIES = [
  'identity',
  'compensation',
  'experience',
  'integrations',
  'architecture',
  'skills',
  'education',
  'general',
] as const;

export type KnowledgeCategory = (typeof KNOWLEDGE_CATEGORIES)[number];

const KNOWLEDGE_CATEGORY_SET = new Set<string>(KNOWLEDGE_CATEGORIES);

export function normalizeKnowledgeCategory(raw: string): KnowledgeCategory {
  const normalized = raw.trim().toLowerCase();
  return KNOWLEDGE_CATEGORY_SET.has(normalized)
    ? (normalized as KnowledgeCategory)
    : 'general';
}

export const KNOWLEDGE_BACKEND = {
  POSTGRES_PGVECTOR: 'postgres-pgvector',
  IN_MEMORY_FALLBACK: 'in-memory-fallback',
} as const;
export type KnowledgeBackend = (typeof KNOWLEDGE_BACKEND)[keyof typeof KNOWLEDGE_BACKEND];

export const KNOWLEDGE_SEARCH_MODE = {
  HYBRID: 'hybrid',
  LEXICAL_FALLBACK: 'lexical-fallback',
  IN_MEMORY: 'in-memory',
} as const;
export type KnowledgeSearchMode = (typeof KNOWLEDGE_SEARCH_MODE)[keyof typeof KNOWLEDGE_SEARCH_MODE];

export const KNOWLEDGE_MATCH_VIA = {
  HYBRID: 'hybrid',
  SEMANTIC: 'semantic',
  LEXICAL: 'lexical',
  FALLBACK: 'fallback',
} as const;
export type KnowledgeMatchVia = (typeof KNOWLEDGE_MATCH_VIA)[keyof typeof KNOWLEDGE_MATCH_VIA];

export const UPSERT_ACTION = {
  SKIPPED_UNCHANGED: 'skipped-unchanged',
  UPSERTED: 'upserted',
} as const;
export type UpsertAction = (typeof UPSERT_ACTION)[keyof typeof UPSERT_ACTION];

export interface KnowledgeChunkDraft {
  id: string;
  documentId: string;
  chunkIndex: number;
  sectionId: string;
  sectionTitle: string;
  contextualHeader: string;
  content: string;
  embeddedText: string;
  tags: string[];
  tokenEstimate: number;
  contentHash: string;
  metadata: Record<string, unknown>;
}

export interface KnowledgeChunkWithEmbedding extends KnowledgeChunkDraft {
  embedding: number[];
}

export interface KnowledgeDocumentDraft {
  id: string;
  sourcePath: string;
  title: string;
  category: KnowledgeCategory;
  contentHash: string;
  metadata: Record<string, unknown>;
  chunks: KnowledgeChunkDraft[];
}

export interface KnowledgeTopic {
  id: string;
  title: string;
  category: KnowledgeCategory;
  chunkCount: number;
}

export interface KnowledgeSearchQuery {
  query: string;
  keywords?: string[];
  category?: KnowledgeCategory | 'all';
  limit?: number;
}

export interface KnowledgeSearchHit {
  id: string;
  documentId: string;
  documentTitle: string;
  sectionId: string;
  sectionTitle: string;
  contextualHeader: string;
  category: string;
  content: string;
  tags: string[];
  semanticSimilarity: number;
  lexicalScore: number;
  rrfScore: number;
  matchedVia: KnowledgeMatchVia;
}

export interface KnowledgeSearchResult {
  hits: KnowledgeSearchHit[];
  mode: KnowledgeSearchMode;
}

export interface KnowledgeHealthStatus {
  backend: KnowledgeBackend;
  connected: boolean;
  documentCount: number;
  chunkCount: number;
  embeddingModel: string;
  embeddingDimensions: number;
}

export interface UpsertDocumentResult {
  documentId: string;
  action: UpsertAction;
  chunkCount: number;
}
