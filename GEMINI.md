# Portfolio AI Backend (`api-santiago-jv`) — Gemini Context

This repository is the NestJS 12 + `@nestjs/ai` + PostgreSQL `pgvector` Hybrid RAG backend powering `https://api.santiago-jv.tech`. Read [AGENTS.md](./AGENTS.md) as the canonical architecture handbook.

@AGENTS.md

## Quick Rules for Gemini

1. **Single source of truth for enums**: Use `KNOWLEDGE_CATEGORIES`, `KNOWLEDGE_BACKEND`, `KNOWLEDGE_SEARCH_MODE`, `KNOWLEDGE_MATCH_VIA`, `UPSERT_ACTION`, and `normalizeKnowledgeCategory()` from `src/domain/knowledge/knowledge.types.ts`.
2. **Hexagonal boundaries**: Never import infrastructure adapters directly inside `src/domain/` or `src/application/`; inject ports from `src/domain/knowledge/knowledge.ports.ts`.
3. **Security & privacy invariants**:
   - NEVER store prompts or private knowledge markdown inside `src/`.
   - Preserve `HmacOriginGuard` (HMAC-SHA256 v2 + 60s replay window + Cloudflare origin check), `RateLimitGuard`, and `PromptInjectionGuard`.
   - Never print `.env`, API keys, HMAC secrets, or database connection strings.
4. **Schema parity**: Any DB schema change must update both `migrations/001_init_rag.sql` and `src/infrastructure/database/rag-schema.ts`.
5. **Mandatory verification before finishing any code change**:
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```
6. **Git signing & releases**: Always use `git commit -S` and `git tag -s`; never use `--no-gpg-sign`.

## Modular Rules & Runbooks

- [.agents/rules/architecture-and-solid.md](./.agents/rules/architecture-and-solid.md)
- [.agents/rules/git-signing-and-release.md](./.agents/rules/git-signing-and-release.md)
- [docs/RUNBOOKS.md](./docs/RUNBOOKS.md)
- CI Workflows: [.github/workflows/ci.yml](./.github/workflows/ci.yml), [.github/workflows/release.yml](./.github/workflows/release.yml)
