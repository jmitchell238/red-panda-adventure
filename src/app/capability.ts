export interface CapabilityResult {
  webgl2: boolean;
  reason: string | null;
}

export function detectWebGL2(
  createCanvas: () => { getContext: (id: string) => unknown } = () => {
    if (typeof document === 'undefined') {
      return { getContext: () => null };
    }
    return document.createElement('canvas');
  },
): CapabilityResult {
  try {
    const canvas = createCanvas();
    const context = canvas.getContext('webgl2');
    if (!context) {
      return {
        webgl2: false,
        reason: 'This browser cannot start the 3D view. Please try a newer Safari, Chrome, or Edge.',
      };
    }
    return { webgl2: true, reason: null };
  } catch {
    return {
      webgl2: false,
      reason: 'This browser cannot start the 3D view. Please try a newer Safari, Chrome, or Edge.',
    };
  }
}
