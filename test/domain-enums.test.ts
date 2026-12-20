import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  KNOWLEDGE_BACKEND,
  KNOWLEDGE_CATEGORIES,
  KNOWLEDGE_MATCH_VIA,
  KNOWLEDGE_SEARCH_MODE,
  normalizeKnowledgeCategory,
  UPSERT_ACTION,
} from '../src/domain/knowledge/knowledge.types.js';

describe('Domain enums & architecture guardrails (api-santiago-jv)', () => {
  it('normalizes known and unknown knowledge categories safely', () => {
    for (const category of KNOWLEDGE_CATEGORIES) {
      assert.equal(normalizeKnowledgeCategory(category), category);
      assert.equal(normalizeKnowledgeCategory(` ${category.toUpperCase()} `), category);
    }
    assert.equal(normalizeKnowledgeCategory('unknown-section'), 'general');
    assert.equal(normalizeKnowledgeCategory(''), 'general');
  });

  it('defines canonical enum constants without duplicates', () => {
    assert.equal(new Set(Object.values(KNOWLEDGE_BACKEND)).size, 2);
    assert.equal(new Set(Object.values(KNOWLEDGE_SEARCH_MODE)).size, 3);
    assert.equal(new Set(Object.values(KNOWLEDGE_MATCH_VIA)).size, 4);
    assert.equal(new Set(Object.values(UPSERT_ACTION)).size, 2);
  });

  it('forbids raw backend string comparisons in knowledge-repository.service.ts', () => {
    const source = fs.readFileSync(
      path.resolve('src/domain/knowledge-repository.service.ts'),
      'utf8',
    );
    const forbidden = /(?:===|!==)\s*['"](?:postgres-pgvector|in-memory-fallback)['"]/;
    assert.equal(forbidden.test(source), false);
  });
});
