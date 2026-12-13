import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateEmail,
  validateName,
  validatePhone,
  validateMessage,
  validateContactForm,
  sanitizeInput,
} from './validation.ts';

describe('validateEmail', () => {
  it('accepts valid business emails', () => {
    assert.deepEqual(validateEmail('team@kieyverse.in'), { isValid: true });
    assert.deepEqual(validateEmail('  founder@company.co.in '), { isValid: true });
  });

  it('rejects empty or malformed emails', () => {
    assert.equal(validateEmail('').isValid, false);
    assert.equal(validateEmail('invalid-email').isValid, false);
    assert.equal(validateEmail('user@domain').isValid, false);
  });
});

describe('validateName', () => {
  it('accepts names between 2 and 150 characters', () => {
    assert.deepEqual(validateName('KIEY VERSE'), { isValid: true });
  });

  it('rejects too-short or overly long names', () => {
    assert.equal(validateName('').isValid, false);
    assert.equal(validateName('A').isValid, false);
    assert.equal(validateName('A'.repeat(151)).isValid, false);
  });
});

describe('validatePhone', () => {
  it('treats empty phone numbers as valid because phone is optional', () => {
    assert.deepEqual(validatePhone(''), { isValid: true });
    assert.deepEqual(validatePhone('   '), { isValid: true });
  });

  it('accepts valid phone numbers and rejects invalid strings', () => {
    assert.deepEqual(validatePhone('+91 98765 43210'), { isValid: true });
    assert.equal(validatePhone('abc').isValid, false);
  });
});

describe('validateMessage', () => {
  it('accepts valid project descriptions', () => {
    assert.deepEqual(validateMessage('Looking to hire 5 React developers.'), {
      isValid: true,
    });
  });

  it('rejects short or excessively long messages', () => {
    assert.equal(validateMessage('Hi').isValid, false);
    assert.equal(validateMessage('x'.repeat(2001)).isValid, false);
  });
});

describe('validateContactForm', () => {
  it('passes when all required fields are valid', () => {
    const result = validateContactForm({
      name: 'Acme Corp',
      email: 'ops@acme.com',
      phone: '+91 9876543210',
      message: 'Need manpower resourcing for Madurai operations.',
    });
    assert.equal(result.isValid, true);
    assert.deepEqual(result.errors, {});
  });

  it('collects field-specific errors for invalid submissions', () => {
    const result = validateContactForm({
      name: 'A',
      email: 'bad-email',
      phone: '12',
      message: 'hey',
    });
    assert.equal(result.isValid, false);
    assert.ok(result.errors.name);
    assert.ok(result.errors.email);
    assert.ok(result.errors.phone);
    assert.ok(result.errors.message);
  });
});

describe('sanitizeInput', () => {
  it('escapes HTML special characters', () => {
    assert.equal(
      sanitizeInput(`<script>alert("xss")</script> & 'quote'`),
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#x27;quote&#x27;'
    );
  });
});
