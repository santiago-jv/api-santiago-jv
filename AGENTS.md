# Repository Guidelines (`api-santiago-jv`)

Canonical AI-agent handbook for the NestJS 12 + `@nestjs/ai` + PostgreSQL `pgvector` Hybrid RAG backend (`https://api.santiago-jv.tech`).

## 1. Architecture & Hexagonal Boundaries

```text
api-santiago-jv/
├── api/                         # Vercel serverless entrypoint
├── migrations/                  # Idempotent PostgreSQL + pgvector SQL migrations
├── scripts/                     # db:migrate, ingest, rag:search, pack:secrets
├── src/
│   ├── main.ts                  # NestJS bootstrap, body size limit (24kb), CORS
│   ├── app.module.ts            # Root module & DI port wiring
│   ├── presentation/
│   │   └── agent.controller.ts  # HTTP controllers (/health, /chat, /config/public)
│   ├── application/
│   │   ├── portfolio-agent.service.ts   # @nestjs/ai agent orchestration & fallback logic
│   │   └── portfolio-tools.provider.ts  # @AgentFunction RAG & profile tools
│   ├── domain/
│   │   ├── knowledge-repository.service.ts  # Hybrid search orchestration
│   │   ├── site-config.service.ts           # Dynamic Remote Config cascading
│   │   └── knowledge/
│   │       ├── knowledge.types.ts   # SINGLE SOURCE OF TRUTH: typed enum constants & normalizers
│   │       ├── knowledge.ports.ts   # Hexagonal ports & DI Symbols
│   │       └── markdown-chunker.ts  # Contextual markdown chunking
│   └── infrastructure/
│       ├── ai/nestjs-embedding.adapter.ts
│       ├── database/{postgres-pool.provider,pgvector-knowledge.repository,in-memory-knowledge.repository,rag-schema}.ts
│       └── security/{hmac-origin,prompt-injection,rate-limit}.guard.ts
└── test/
    ├── api-santiago-jv.test.ts      # Agent, RAG, Remote Config & 6-layer security suite
    ├── domain-enums.test.ts         # Enum constant & architecture guardrails
    └── integration/pgvector-rag.test.ts
```

## 2. Non-Negotiable Rules

1. **Repository privacy**: NEVER commit prompts, CVs, or raw knowledge markdown inside `src/`. Keep private knowledge in `.private/` (gitignored) and ingest into PostgreSQL.
2. **Typed domain constants**: Use `KNOWLEDGE_CATEGORIES`, `KNOWLEDGE_BACKEND`, `KNOWLEDGE_SEARCH_MODE`, `KNOWLEDGE_MATCH_VIA`, `UPSERT_ACTION`, and `normalizeKnowledgeCategory()` from `src/domain/knowledge/knowledge.types.ts`. Never scatter raw backend/mode strings.
3. **Hexagonal DIP**: Application and domain code depend ONLY on ports in `src/domain/knowledge/knowledge.ports.ts`, never concrete DB/AI adapters.
4. **6-layer security**: Preserve `HmacOriginGuard` (Origin, Cloudflare Origin Token, 60s replay window, HMAC-SHA256 v2 with `X-Client-IP`), `RateLimitGuard`, `PromptInjectionGuard`, XML delimiter wrapping, and output sanitization.
5. **Schema sync**: Keep `migrations/001_init_rag.sql` synchronized with `src/infrastructure/database/rag-schema.ts` (enforced by unit tests).
6. **Language policy**: Code, comments, commits, `CHANGELOG.md`, and docs are strictly **English**.
7. **Verification gate**: Run `npm run typecheck && npm test && npm run build` before committing.
