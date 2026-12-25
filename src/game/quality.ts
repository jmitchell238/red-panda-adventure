export interface QualityProfile {
  id: 'low' | 'high';
  maxBufferWidth: number;
  maxBufferHeight: number;
  foliageCount: number;
  shadows: boolean;
}

export const LOW_QUALITY: QualityProfile = {
  id: 'low',
  maxBufferWidth: 960,
  maxBufferHeight: 720,
  foliageCount: 48,
  shadows: false,
};

export const HIGH_QUALITY: QualityProfile = {
  id: 'high',
  maxBufferWidth: 1280,
  maxBufferHeight: 960,
  foliageCount: 96,
  shadows: false,
};

export function chooseQuality(preferHigh: boolean): QualityProfile {
  return preferHigh ? HIGH_QUALITY : LOW_QUALITY;
}

export function bufferSize(
  cssWidth: number,
  cssHeight: number,
  profile: QualityProfile,
): { width: number; height: number } {
  const width = Math.max(1, cssWidth);
  const height = Math.max(1, cssHeight);
  const scale = Math.min(1, profile.maxBufferWidth / width, profile.maxBufferHeight / height);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
