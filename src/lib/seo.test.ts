import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  SEO_CONFIG,
  generatePageTitle,
  generateOgMeta,
  generateServiceSchema,
} from './seo.ts';

describe('SEO helpers', () => {
  it('formats page titles using the site title template', () => {
    assert.equal(generatePageTitle('Privacy Policy'), 'Privacy Policy | KIEY VERSE');
  });

  it('builds Open Graph metadata with defaults and overrides', () => {
    const og = generateOgMeta({
      title: 'Recruitment Solutions',
      url: 'https://kieyverse.in/#recruitment',
    });

    assert.equal(og.title, 'Recruitment Solutions');
    assert.equal(og.description, SEO_CONFIG.defaultDescription);
    assert.equal(og.url, 'https://kieyverse.in/#recruitment');
    assert.equal(og.siteName, 'KIEY VERSE');
    assert.equal(og.images[0].url, SEO_CONFIG.defaultImage);
  });

  it('builds Schema.org Service JSON-LD payload', () => {
    const schema = generateServiceSchema({
      name: 'Digital Marketing & Performance',
      description: 'High-ROI growth campaigns.',
      url: 'https://kieyverse.in/#digital',
    });

    assert.equal(schema['@type'], 'Service');
    assert.equal(schema.provider.name, 'KIEY VERSE');
    assert.equal(schema.areaServed.name, 'India');
  });
});
