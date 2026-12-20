export interface ParticlesConfig {
  background: string;
  fogColor: string;
  colors: string[];
  opacity: number;
  count: { desktop: number; mobile: number };
  size: { desktop: number; mobile: number };
  radius: number;
  fog: { near: number; far: number };
  camera: { fov: number; near: number; far: number; distance: number };
  rotationSpeed: { x: number; y: number };
  mouse: { strength: number; smoothing: number };
  scroll: { parallax: number; smoothing: number };
  maxPixelRatio: number;
  mobileBreakpoint: number;
  respectReducedMotion: boolean;
}

export const particlesConfig: ParticlesConfig = {
  background:
    "radial-gradient(circle at 12% 18%, #bfe3ff 0%, transparent 50%), " +
    "radial-gradient(circle at 88% 12%, #e4d9ff 0%, transparent 45%), " +
    "radial-gradient(circle at 75% 88%, #ffdfcc 0%, transparent 50%), " +
    "#e3ecf6",
  fogColor: "#e3ecf6",
  colors: ["#07304f", "#3b82f6", "#8b5cf6", "#ff7a59"],
  opacity: 0.55,
  count: { desktop: 2200, mobile: 900 },
  size: { desktop: 5, mobile: 6 },
  radius: 650,
  fog: { near: 250, far: 900 },
  camera: { fov: 60, near: 150, far: 2000, distance: 400 },
  rotationSpeed: { x: 0.00015, y: 0.0004 },
  mouse: { strength: 40, smoothing: 0.03 },
  scroll: { parallax: 0.15, smoothing: 0.05 },
  maxPixelRatio: 2,
  mobileBreakpoint: 768,
  respectReducedMotion: true,
};