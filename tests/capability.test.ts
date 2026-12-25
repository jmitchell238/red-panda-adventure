import { describe, expect, it } from 'vitest';
import { detectWebGL2 } from '../src/app/capability';
import { bufferSize, LOW_QUALITY } from '../src/game/quality';

describe('capability and quality', () => {
  it('reports a friendly error when WebGL2 is missing', () => {
    const result = detectWebGL2(() => ({ getContext: () => null }));
    expect(result.webgl2).toBe(false);
    expect(result.reason).toMatch(/3D view/);
  });

  it('accepts a fake WebGL2 context', () => {
    const result = detectWebGL2(() => ({ getContext: () => ({}) }));
    expect(result.webgl2).toBe(true);
  });

  it('caps the drawing buffer instead of using device pixels', () => {
    const size = bufferSize(2048, 1536, LOW_QUALITY);
    expect(size.width).toBeLessThanOrEqual(960);
    expect(size.height).toBeLessThanOrEqual(720);
  });
});
