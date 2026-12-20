# Architecture & SOLID Rules (`api-santiago-jv`)

1. **Hexagonal Architecture**:
   - `presentation/` handles HTTP transport and validation only.
   - `application/` orchestrates `@nestjs/ai` workflows and tools.
   - `domain/` holds pure business rules, typed enum constants (`knowledge.types.ts`), and port interfaces (`knowledge.ports.ts`).
   - `infrastructure/` implements DB (`pgvector` / in-memory), embedding adapters, and security guards.
2. **Typed enums & safe parsing**:
   - Always normalize DB string values at the infrastructure boundary via `normalizeKnowledgeCategory()`.
   - Never compare raw backend/mode literals inside `domain/` services (enforced by `test/domain-enums.test.ts`).
3. **Graceful degradation**:
   - If query embedding generation fails, fall back cleanly to PostgreSQL FTS lexical mode rather than crashing the request.
