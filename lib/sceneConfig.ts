export type SceneId =
  | 'outside'
  | 'approach'
  | 'entry'
  | 'barista'
  | 'coffee-menu'
  | 'dessert-menu'
  | 'closing'

export interface SceneConfig {
  id: SceneId
  label: string
  scrollStart: number  // 0–1 normalized scroll position
  scrollEnd: number
  bgColor: string
  accentColor: string
  fogColor: string
  fogDensity: number
}

export const SCENES: SceneConfig[] = [
  {
    id: 'outside',
    label: 'Dışarısı',
    scrollStart: 0,
    scrollEnd: 0.14,
    bgColor: '#0a0a0f',
    accentColor: '#1a1a2e',
    fogColor: '#0d0d1a',
    fogDensity: 0.04,
  },
  {
    id: 'approach',
    label: 'Yaklaşma',
    scrollStart: 0.14,
    scrollEnd: 0.28,
    bgColor: '#0f0a05',
    accentColor: '#2a1500',
    fogColor: '#1a0d00',
    fogDensity: 0.03,
  },
  {
    id: 'entry',
    label: 'İçeri Giriş',
    scrollStart: 0.28,
    scrollEnd: 0.42,
    bgColor: '#1c0a00',
    accentColor: '#3d1a00',
    fogColor: '#2a0f00',
    fogDensity: 0.02,
  },
  {
    id: 'barista',
    label: 'Barista',
    scrollStart: 0.42,
    scrollEnd: 0.57,
    bgColor: '#1c0a00',
    accentColor: '#5c2800',
    fogColor: '#3d1a00',
    fogDensity: 0.015,
  },
  {
    id: 'coffee-menu',
    label: 'Kahve Menüsü',
    scrollStart: 0.57,
    scrollEnd: 0.71,
    bgColor: '#1c0a00',
    accentColor: '#7a3800',
    fogColor: '#4a2000',
    fogDensity: 0.01,
  },
  {
    id: 'dessert-menu',
    label: 'Tatlı Menüsü',
    scrollStart: 0.71,
    scrollEnd: 0.85,
    bgColor: '#1c0a00',
    accentColor: '#8a4500',
    fogColor: '#5a2800',
    fogDensity: 0.01,
  },
  {
    id: 'closing',
    label: 'Kapanış',
    scrollStart: 0.85,
    scrollEnd: 1,
    bgColor: '#120800',
    accentColor: '#3d2000',
    fogColor: '#1c0a00',
    fogDensity: 0.008,
  },
]

export function getSceneAtProgress(progress: number): SceneConfig {
  for (let i = SCENES.length - 1; i >= 0; i--) {
    if (progress >= SCENES[i].scrollStart) return SCENES[i]
  }
  return SCENES[0]
}

export function getSceneProgress(scene: SceneConfig, globalProgress: number): number {
  const range = scene.scrollEnd - scene.scrollStart
  if (range === 0) return 0
  return Math.min(1, Math.max(0, (globalProgress - scene.scrollStart) / range))
}
