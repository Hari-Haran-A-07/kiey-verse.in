import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPANY_INFO,
  LEADERS,
  SERVICES,
  RECRUITMENT_WORKFLOW,
  STRATEGIC_FRAMEWORK,
  LEARNING_PATHWAY,
  INDUSTRIES,
  ENGAGEMENT_MODELS,
  THOUGHT_INSIGHTS,
  FAQS,
  NAV_LINKS,
} from './companyContent.ts';

describe('companyContent data integrity', () => {
  it('defines valid company metadata and contact channels', () => {
    assert.equal(COMPANY_INFO.name, 'KIEY VERSE');
    assert.match(COMPANY_INFO.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    assert.ok(COMPANY_INFO.socials.linkedin.startsWith('https://'));
    assert.ok(COMPANY_INFO.socials.instagram.startsWith('https://'));
  });

  it('has unique IDs and non-empty capabilities/deliverables across all services', () => {
    assert.equal(SERVICES.length, 6);
    const ids = new Set(SERVICES.map((s) => s.id));
    assert.equal(ids.size, SERVICES.length);

    for (const service of SERVICES) {
      assert.ok(service.title.length > 0);
      assert.ok(service.capabilities.length >= 3);
      assert.ok(service.deliverables.length >= 3);
      assert.match(service.color, /^#[0-9A-Fa-f]{6}$/);
    }
  });

  it('has valid leader profiles and workflow step counts', () => {
    assert.equal(LEADERS.length, 2);
    assert.equal(RECRUITMENT_WORKFLOW.length, 6);
    assert.equal(STRATEGIC_FRAMEWORK.length, 5);
    assert.equal(LEARNING_PATHWAY.length, 5);
    assert.equal(ENGAGEMENT_MODELS.length, 2);
  });

  it('has unique IDs across industries, insights, and FAQs', () => {
    assert.equal(new Set(INDUSTRIES.map((i) => i.id)).size, INDUSTRIES.length);
    assert.equal(new Set(THOUGHT_INSIGHTS.map((t) => t.id)).size, THOUGHT_INSIGHTS.length);
    assert.equal(new Set(FAQS.map((f) => f.id)).size, FAQS.length);

    for (const insight of THOUGHT_INSIGHTS) {
      assert.ok(insight.content && insight.content.length > 0);
      assert.ok(insight.highlights && insight.highlights.length > 0);
    }

    for (const faq of FAQS) {
      assert.ok(faq.question.endsWith('?'));
      assert.ok(faq.answer.length > 20);
    }
  });

  it('has unique navigation link hrefs starting with #', () => {
    const hrefs = new Set(NAV_LINKS.map((l) => l.href));
    assert.equal(hrefs.size, NAV_LINKS.length);
    for (const link of NAV_LINKS) {
      assert.ok(link.href.startsWith('#'));
    }
  });
});
