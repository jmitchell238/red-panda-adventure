export const LOOK_SENSITIVITY = 0.005;

export function applyCameraYaw(yaw: number, deltaX: number, sensitivity = LOOK_SENSITIVITY): number {
  if (!Number.isFinite(yaw)) return 0;
  if (!Number.isFinite(deltaX) || !Number.isFinite(sensitivity)) return yaw;
  return yaw - deltaX * sensitivity;
}
