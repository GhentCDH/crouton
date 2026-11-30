import { describe, expect, it } from 'vitest';

import { isSafeUrl } from './safe-url';

describe('isSafeUrl', () => {
  it.each([
    'https://example.org/x',
    'http://example.org',
    'mailto:a@b.c',
    '/books/1',
    'books/1',
    '?q=1',
    '#top',
    '{env.DOCS_URL}/guide',
  ])('accepts %s', (url) => expect(isSafeUrl(url)).toBe(true));

  it.each([
    'javascript:alert(1)',
    'JavaScript:alert(1)',
    ' javascript:alert(1)',
    'java\tscript:alert(1)',
    'java\nscript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
  ])('rejects %j', (url) => expect(isSafeUrl(url)).toBe(false));

  it('rejects non-strings', () => expect(isSafeUrl(undefined)).toBe(false));
});
