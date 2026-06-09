'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SCENES, getSceneAtProgress, getSceneProgress } from '@/lib/sceneConfig'

gsap.registerPlugin(ScrollTrigger)

interface ScrollManagerProps {
  onProgressChange: (progress: number) => void
}

const SCENE_LABELS: Record<string, string> = {
  outside: 'Dışarısı',
  approach: 'Kapıya Yaklaşma',
  entry: 'İçeri Giriş',
  barista: 'Barista',
  'coffee-menu': 'Kahve Menüsü',
  'dessert-menu': 'Tatlı Menüsü',
  closing: 'Rezervasyon',
}

export default function ScrollManager({ onProgressChange }: ScrollManagerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef(0)
  const [activeScene, setActiveScene] = useState(SCENES[0].id)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Single ScrollTrigger on the whole scroll container
    const st = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress
        progressRef.current = progress
        onProgressChange(progress)

        const scene = getSceneAtProgress(progress)
        setActiveScene(scene.id)
      },
    })

    // Pin each scene section
    SCENES.forEach((scene) => {
      const el = document.getElementById(`scene-${scene.id}`)
      if (!el) return

      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: '+=100%',
        pin: true,
        pinSpacing: false,
        scrub: true,
      })
    })

    return () => {
      st.kill()
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [onProgressChange])

  return (
    <>
      {/* Scroll container — 700vh gives smooth per-scene pacing */}
      <div ref={containerRef} className="relative" style={{ height: '700vh' }}>
        {SCENES.map((scene) => (
          <div
            key={scene.id}
            id={`scene-${scene.id}`}
            className="w-full h-screen flex items-center justify-center"
            style={{
              position: 'relative',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            <SceneOverlay sceneId={scene.id} />
          </div>
        ))}
      </div>

      {/* Scene indicator */}
      <div
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-2"
        style={{ pointerEvents: 'none' }}
      >
        {SCENES.map((scene) => (
          <div
            key={scene.id}
            className="transition-all duration-500"
            style={{
              width: activeScene === scene.id ? 24 : 6,
              height: 6,
              borderRadius: 3,
              background: activeScene === scene.id ? '#f5c97a' : 'rgba(255,255,255,0.3)',
            }}
          />
        ))}
      </div>
    </>
  )
}

function SceneOverlay({ sceneId }: { sceneId: string }) {
  switch (sceneId) {
    case 'outside':
      return (
        <div className="text-center" style={{ pointerEvents: 'none' }}>
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: 'rgba(140,160,220,0.6)' }}
          >
            Rainy Night
          </p>
          <h1
            className="text-6xl font-light tracking-tight"
            style={{
              color: '#c8d4f0',
              textShadow: '0 0 40px rgba(80,120,255,0.4)',
              fontFamily: 'Georgia, serif',
            }}
          >
            Rainy Brew
          </h1>
          <p
            className="mt-4 text-sm"
            style={{ color: 'rgba(140,160,220,0.5)' }}
          >
            ↓ Scroll to enter
          </p>
        </div>
      )

    case 'approach':
      return (
        <div className="text-center" style={{ pointerEvents: 'none' }}>
          <p
            className="text-sm tracking-widest"
            style={{ color: 'rgba(200,160,80,0.7)', fontFamily: 'Georgia, serif' }}
          >
            Sıcaklık bekliyor...
          </p>
        </div>
      )

    case 'entry':
      return (
        <div className="text-center" style={{ pointerEvents: 'none' }}>
          <p
            className="text-2xl font-light"
            style={{
              color: '#f5c97a',
              textShadow: '0 0 30px rgba(245,180,80,0.5)',
              fontFamily: 'Georgia, serif',
            }}
          >
            Hoş Geldiniz
          </p>
        </div>
      )

    case 'barista':
      return (
        <div className="text-center" style={{ pointerEvents: 'none' }}>
          <p
            className="text-xs tracking-[0.3em] uppercase mb-2"
            style={{ color: 'rgba(200,140,60,0.6)' }}
          >
            El yapımı, sevgiyle
          </p>
          <p
            className="text-3xl font-light"
            style={{ color: '#e8b870', fontFamily: 'Georgia, serif' }}
          >
            Her fincan bir hikaye
          </p>
        </div>
      )

    case 'coffee-menu':
      return (
        <div className="text-center px-8" style={{ pointerEvents: 'none' }}>
          <p
            className="text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: 'rgba(200,140,60,0.7)' }}
          >
            Kahve Menüsü
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            {['Espresso', 'Latte', 'Cortado', 'Filter'].map((name) => (
              <div
                key={name}
                className="border rounded-lg p-4"
                style={{
                  borderColor: 'rgba(200,140,60,0.2)',
                  background: 'rgba(30,10,0,0.6)',
                  color: '#e8c87a',
                  fontFamily: 'Georgia, serif',
                }}
              >
                <p className="text-lg font-light">{name}</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(200,150,80,0.5)' }}>
                  placeholder
                </p>
              </div>
            ))}
          </div>
        </div>
      )

    case 'dessert-menu':
      return (
        <div className="text-center px-8" style={{ pointerEvents: 'none' }}>
          <p
            className="text-xs tracking-[0.4em] uppercase mb-6"
            style={{ color: 'rgba(200,140,60,0.7)' }}
          >
            Tatlı Menüsü
          </p>
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            {['Tiramisu', 'Cheesecake', 'Brownie', 'Macaron'].map((name) => (
              <div
                key={name}
                className="border rounded-lg p-4"
                style={{
                  borderColor: 'rgba(200,140,60,0.2)',
                  background: 'rgba(30,10,0,0.6)',
                  color: '#e8c87a',
                  fontFamily: 'Georgia, serif',
                }}
              >
                <p className="text-lg font-light">{name}</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(200,150,80,0.5)' }}>
                  placeholder
                </p>
              </div>
            ))}
          </div>
        </div>
      )

    case 'closing':
      return (
        <div className="text-center" style={{ pointerEvents: 'none' }}>
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: 'rgba(200,140,60,0.6)' }}
          >
            Masa Rezervasyonu
          </p>
          <p
            className="text-3xl font-light mb-8"
            style={{ color: '#e8b870', fontFamily: 'Georgia, serif' }}
          >
            Bir fincan için buradayız
          </p>
          <button
            className="border px-8 py-3 text-sm tracking-widest uppercase transition-all duration-300 hover:bg-amber-900/30"
            style={{
              borderColor: 'rgba(200,140,60,0.4)',
              color: '#e8b870',
              pointerEvents: 'all',
            }}
          >
            Rezervasyon Yap
          </button>
        </div>
      )

    default:
      return null
  }
}
