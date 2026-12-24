import { describe, expect, it, vi } from 'vitest';

const unusedVariable = 123;

describe('Intentional CI check failures', () => {
  it('uses a mock', () => {
    const mockFn = vi.fn();
    expect(mockFn).toBeDefined();
  });

  it('has an expect that is never executed', () => {
    const shouldRun = false;
    if (shouldRun) {
      expect(1).toBe(1);
    }
  });
});
