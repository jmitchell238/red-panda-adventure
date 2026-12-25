# ADR 0001: Phase 1 stack

## Status

Provisional. Target device is the iPad Pro 12.9-inch 1st generation on iPadOS 16.7.16, the last version that model can download. Desktop spike only. Physical iPad evidence is still required before Gate 1.

## Decision

Use Three.js `WebGLRenderer`, TypeScript, and Vite, pinned in `package.json`.

- `three@0.188.0`
- `vite@8.4.6`
- `typescript@7.1.2`
- `vitest@5.1.2`
- Build target: `safari16`

No WebGPU, SharedArrayBuffer, threads, or CDN assets.

## Fallback

If the first-gen iPad fails the 10-minute Safari and home-screen test after lowering resolution and foliage, compare PlayCanvas, then Godot Compatibility single-thread.

## Release path

Static GitHub Pages at `/red-panda-adventure/`. Arcade Hub listing waits for James after later gates.
