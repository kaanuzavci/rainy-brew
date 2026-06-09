'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SCENES, getSceneAtProgress } from '@/lib/sceneConfig'

interface SceneProps {
  scrollProgress: number
}

const RAIN_COUNT = 8000

export default function Scene({ scrollProgress }: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rainRef = useRef<THREE.Points | null>(null)
  const frameRef = useRef<number>(0)
  const progressRef = useRef(0)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    renderer.setClearColor(0x0a0a0f, 1)
    mount.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Scene
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x0d0d1a, 0.04)
    sceneRef.current = scene

    // Camera
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    )
    camera.position.set(0, 0, 5)
    cameraRef.current = camera

    // Rain particles
    const positions = new Float32Array(RAIN_COUNT * 3)
    const velocities = new Float32Array(RAIN_COUNT)

    for (let i = 0; i < RAIN_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      velocities[i] = 0.04 + Math.random() * 0.06
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.PointsMaterial({
      color: 0x8899cc,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    })

    const rain = new THREE.Points(geometry, material)
    scene.add(rain)
    rainRef.current = rain

    // Ambient neon lights for outdoor scene
    const ambientLight = new THREE.AmbientLight(0x111133, 0.5)
    scene.add(ambientLight)

    const neonBlue = new THREE.PointLight(0x3355ff, 2, 20)
    neonBlue.position.set(-5, 3, 2)
    scene.add(neonBlue)

    const neonPink = new THREE.PointLight(0xff2255, 1.5, 15)
    neonPink.position.set(5, 2, 1)
    scene.add(neonPink)

    const warmLight = new THREE.PointLight(0xff8844, 0, 25)
    warmLight.position.set(0, -2, 3)
    scene.add(warmLight)

    // Resize handler
    const onResize = () => {
      if (!mount) return
      camera.aspect = mount.clientWidth / mount.clientHeight
      camera.updateProjectionMatrix()
      renderer.setSize(mount.clientWidth, mount.clientHeight)
    }
    window.addEventListener('resize', onResize)

    // Animation loop
    const clock = new THREE.Clock()

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
      const delta = clock.getDelta()
      const progress = progressRef.current
      const currentScene = getSceneAtProgress(progress)

      // Update rain — slow down/stop indoors
      const rainIntensity = Math.max(0, 1 - (progress - 0.28) / 0.14)
      const positions = geometry.attributes.position.array as Float32Array

      for (let i = 0; i < RAIN_COUNT; i++) {
        positions[i * 3 + 1] -= velocities[i] * rainIntensity * 60 * delta

        if (positions[i * 3 + 1] < -15) {
          positions[i * 3 + 1] = 15
          positions[i * 3] = (Math.random() - 0.5) * 30
        }
      }
      geometry.attributes.position.needsUpdate = true
      material.opacity = 0.15 + rainIntensity * 0.5

      // Crossfade background color
      const bg = new THREE.Color(currentScene.bgColor)
      renderer.setClearColor(bg, 1)

      // Fog color transition
      const fogColor = new THREE.Color(currentScene.fogColor)
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(fogColor, 0.05)
        scene.fog.density += (currentScene.fogDensity - scene.fog.density) * 0.05
      }

      // Warm indoor light grows as we enter
      const indoorProgress = Math.max(0, Math.min(1, (progress - 0.28) / 0.14))
      warmLight.intensity = indoorProgress * 3

      // Slight camera drift
      camera.position.x = Math.sin(clock.elapsedTime * 0.1) * 0.2
      camera.position.y = Math.cos(clock.elapsedTime * 0.07) * 0.1

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  // Sync scroll progress without re-mounting
  useEffect(() => {
    progressRef.current = scrollProgress
  }, [scrollProgress])

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  )
}
