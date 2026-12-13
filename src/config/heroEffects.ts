export interface AuroraConfig {
  colorStops: string[];
  amplitude: number;
  blend: number;
  speed: number;
  height: number;
  scale: number;
  glow: number;
  brightness: number;
  layers: number;
  direction: 'top' | 'bottom';
  opacity: number;
  lightMode: boolean;
  mouseInteraction: boolean;
  intro: boolean;
  dpr: number;
  containerHeight: number;
  showTopGlow: boolean;
  topGlowColor: string;
  bottomFadeHeight: number;
}

export const DEFAULT_AURORA_CONFIG: AuroraConfig = {
  colorStops: ['#5eeeb2', '#7cff67', '#7cff67', '#5eeeb2'],
  amplitude: 0.6,
  blend: 0.39,
  speed: 1.15,
  height: 0.59,
  scale: 1,
  glow: 1.5,
  brightness: 1,
  layers: 3,
  direction: 'top',
  opacity: 1,
  lightMode: true,
  mouseInteraction: true,
  intro: true,
  dpr: 1,
  containerHeight: 50,
  showTopGlow: true,
  topGlowColor: '#5eeeb2',
  bottomFadeHeight: 192,
};

export interface WavesConfig {
  horizonColor: string;
  waveColor: string;
  crestColor: string;
  backgroundColor: string;
  lightMode: boolean;
  speed: number;
  amplitude: number;
  waveScale: number;
  waveRatio: number;
  swell: number;
  turbulence: number;
  tilt: number;
  zoom: number;
  height: number;
  fogDepth: number;
  relief: number;
  lightAngle: number;
  sheen: number;
  brightness: number;
  opacity: number;
  grain: number;
  mouseInteraction: boolean;
  mouseStrength: number;
  parallaxStrength: number;
  swellOnClick: boolean;
  intro: boolean;
  dpr: number;
  containerHeight: number;
  bottomOffset: number;
  parallaxRise: number;
}

export const DEFAULT_WAVES_CONFIG: WavesConfig = {
  horizonColor: '#fbfbfa',
  waveColor: '#fbfbfa',
  crestColor: '#fbfbfa',
  backgroundColor: 'transparent',
  lightMode: false,
  speed: 0.45,
  amplitude: 0.95,
  waveScale: 1.05,
  waveRatio: 0.85,
  swell: 9,
  turbulence: 8,
  tilt: 72,
  zoom: 2,
  height: 7.1,
  fogDepth: 15,
  relief: 0.98,
  lightAngle: 225,
  sheen: 0,
  brightness: 0.55,
  opacity: 0.7,
  grain: 0.01,
  mouseInteraction: true,
  mouseStrength: 0.17,
  parallaxStrength: 0.5,
  swellOnClick: true,
  intro: true,
  dpr: 1,
  containerHeight: 610,
  bottomOffset: 0,
  parallaxRise: -120,
};
