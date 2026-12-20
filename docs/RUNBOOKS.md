# API Backend (`api-santiago-jv`) — Operational Runbooks

## 1. Local Setup & Quality Gate

```bash
npm ci
npm run dev          # Hot-reload NestJS server (tsx watch)
npm run typecheck    # tsc --noEmit
npm test             # Unit & architecture suite (tsx --test test/*.test.ts)
npm run build        # Production compile (tsconfig.build.json)
```

## 2. Database & RAG Ingestion

```bash
npm run db:migrate        # Apply PostgreSQL + pgvector migrations
npm run ingest            # Chunk, embed & upsert .private/ knowledge into pgvector
npm run rag:search        # Inspect hybrid search hits locally
npm run test:integration  # Run pgvector integration suite (requires DB)
```

## 3. Signed Commit & Deploy Workflow

```bash
git status -s
git add <explicit-paths>
git commit -S -m "feat(scope): summary"
git log -1 --show-signature
git push origin main
```

Vercel deploys `main` to `https://api.santiago-jv.tech`. Verify live health:

```bash
curl -fsS https://api.santiago-jv.tech/health
```

## 4. Troubleshooting

- **Schema mismatch test failure**: Keep `migrations/001_init_rag.sql` and `src/infrastructure/database/rag-schema.ts` in sync.
- **HMAC 401 errors from `ai-santiago-jv`**: Verify `CHAT_HMAC_SECRET`, clock skew (<60s), and `X-Client-IP` header forwarding.
