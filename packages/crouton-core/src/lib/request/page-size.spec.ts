import { describe, expect, it } from 'vitest';

import { MAX_PAGE_SIZE, RequestSchema } from './request.model';

describe('RequestSchema pageSize cap', () => {
  it('accepts up to MAX_PAGE_SIZE', () => {
    expect(RequestSchema.parse({ pageSize: String(MAX_PAGE_SIZE) }).pageSize).toBe(MAX_PAGE_SIZE);
  });

  it('rejects larger page sizes', () => {
    expect(RequestSchema.safeParse({ pageSize: '1000000000' }).success).toBe(false);
  });

  it('defaults to 20', () => {
    expect(RequestSchema.parse({}).pageSize).toBe(20);
  });
});
