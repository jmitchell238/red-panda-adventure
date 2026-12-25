export interface HudSample {
  fps: number;
  p50: number;
  p95: number;
  over100: number;
  drawCalls: number;
  triangles: number;
  textures: number;
  geometries: number;
  buffer: string;
  contextLosses: number;
  failedLoads: number;
}

export class PerfHud {
  readonly element: HTMLDivElement;
  private readonly samples: number[] = [];
  private over100 = 0;
  private visible = true;

  constructor(parent: HTMLElement) {
    this.element = document.createElement('div');
    this.element.className = 'hud';
    parent.appendChild(this.element);
  }

  toggle(): void {
    this.visible = !this.visible;
    this.element.hidden = !this.visible;
  }

  record(frameMs: number): void {
    this.samples.push(frameMs);
    if (this.samples.length > 600) this.samples.shift();
    if (frameMs > 100) this.over100 += 1;
  }

  render(sample: Omit<HudSample, 'fps' | 'p50' | 'p95' | 'over100'>): void {
    if (!this.visible) return;
    const sorted = [...this.samples].sort((a, b) => a - b);
    const p50 = percentile(sorted, 0.5);
    const p95 = percentile(sorted, 0.95);
    const fps = p50 > 0 ? 1000 / p50 : 0;
    this.element.textContent = [
      `FPS ${fps.toFixed(0)}  p50 ${p50.toFixed(1)}ms  p95 ${p95.toFixed(1)}ms`,
      `>100ms ${this.over100}  draws ${sample.drawCalls}  tris ${sample.triangles}`,
      `tex ${sample.textures}  geo ${sample.geometries}  buf ${sample.buffer}`,
      `lost ${sample.contextLosses}  load fail ${sample.failedLoads}`,
    ].join('\n');
  }
}

function percentile(sorted: number[], p: number): number {
  if (!sorted.length) return 0;
  const index = Math.min(sorted.length - 1, Math.max(0, Math.round((sorted.length - 1) * p)));
  return sorted[index] ?? 0;
}
