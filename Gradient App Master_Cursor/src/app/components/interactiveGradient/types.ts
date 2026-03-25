export interface ColorRGB {
  r: number;
  g: number;
  b: number;
}

/** Gradient modes used in canvas + UI (includes legacy / alt labels like windmill → spiral). */
export type GradientType =
  | 'linear'
  | 'radial'
  | 'angle'
  | 'spiral'
  | 'polygon'
  | 'polygon-solid'
  | 'star'
  | 'starburst'
  | 'waves'
  | 'shapes'
  | 'fade'
  | 'mesh'
  | 'noise'
  | 'plasma'
  | 'grid'
  | 'checkerboard'
  | 'zigzag'
  | 'tunnel'
  | 'conical-spiral'
  | 'radial-burst'
  | 'freeform'
  | 'voronoi'
  | 'iridescent'
  | 'windmill'
  | 'stripes'
  | 'circles';

export interface ColorPin {
  id: string;
  x: number;
  y: number;
  color: ColorRGB;
  radius: number;
}

export type EffectType =
  | 'none'
  | 'kaleidoscope'
  | 'invert'
  | 'pixelate'
  | 'twist'
  | 'triangulate'
  | 'chromatic'
  | 'fisheye'
  | 'film-grain'
  | 'oil-paint'
  | 'charcoal'
  | 'sepia'
  | 'posterize'
  | 'digital-noise'
  | 'halftone'
  | 'scan-lines'
  | 'vhs-glitch'
  | 'dust-scratches'
  | 'motion-blur'
  | 'radial-blur'
  | 'blur'
  | 'pinch'
  | 'wave-distortion'
  | 'color-shift'
  | 'duotone'
  | 'tritone'
  | 'color-dodge'
  | 'color-burn'
  | 'solarize'
  | 'vignette'
  | 'grid'
  | 'bokeh'
  | 'brightness'
  | 'dither'
  | 'slit-scan'
  | 'diffusion';

export type BlendMode =
  | 'none'
  | 'double-exposure'
  | 'screen'
  | 'multiply'
  | 'overlay'
  | 'soft-light'
  | 'hard-light'
  | 'difference'
  | 'exclusion';

export interface RecordingFrame {
  colors: ColorRGB[];
  angle: number;
  zoom: number;
  timestamp: number;
}

export const DEFAULT_COLORS: ColorRGB[] = [
  { r: 255, g: 100, b: 200 },
  { r: 180, g: 100, b: 255 },
  { r: 100, g: 150, b: 255 },
  { r: 100, g: 255, b: 200 },
  { r: 150, g: 255, b: 150 },
  { r: 255, g: 200, b: 100 },
];

export const DEG_TO_RAD = Math.PI / 180;
export const TWO_PI = Math.PI * 2;
