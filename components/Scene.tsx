'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { SCENES, getSceneAtProgress } from '@/lib/sceneConfig'

interface SceneProps {
  scrollProgress: number
}

const RAIN_COUNT = 8000
const DROP_LENGTH = 0.4

export default function Scene({ scrollProgress }: SceneProps) {
  const mountRef = useRef<HTMLDivElement>(null)
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null)
  const sceneRef = useRef<THREE.Scene | null>(null)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const rainRef = useRef<THREE.LineSegments | null>(null)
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
    camera.position.set(0, 1, 5)
    camera.lookAt(0, -1, 0)
    cameraRef.current = camera

    // Rain as LineSegments — 2 vertices per drop (top + bottom)
    const positions = new Float32Array(RAIN_COUNT * 6)
    const velocities = new Float32Array(RAIN_COUNT)

    for (let i = 0; i < RAIN_COUNT; i++) {
      const x = (Math.random() - 0.5) * 30
      const y = Math.random() * 17 - 2
      const z = (Math.random() - 0.5) * 20
      positions[i * 6]     = x
      positions[i * 6 + 1] = y
      positions[i * 6 + 2] = z
      positions[i * 6 + 3] = x
      positions[i * 6 + 4] = y - DROP_LENGTH
      positions[i * 6 + 5] = z
      velocities[i] = 0.04 + Math.random() * 0.06
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

    const material = new THREE.LineBasicMaterial({
      color: 0x99aadd,
      transparent: true,
      opacity: 0.6,
    })

    const rain = new THREE.LineSegments(geometry, material)
    scene.add(rain)
    rainRef.current = rain

    // Wet floor — reflects neon lights
    const floorGeo = new THREE.PlaneGeometry(50, 50)
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x030306,
      metalness: 0.95,
      roughness: 0.05,
      transparent: true,
      opacity: 0.85,
    })
    const floor = new THREE.Mesh(floorGeo, floorMat)
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -3
    scene.add(floor)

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
      const pos = geometry.attributes.position.array as Float32Array

      for (let i = 0; i < RAIN_COUNT; i++) {
        pos[i * 6 + 1] -= velocities[i] * rainIntensity * 60 * delta
        pos[i * 6 + 4] = pos[i * 6 + 1] - DROP_LENGTH

        if (pos[i * 6 + 1] < -3) {
          const nx = (Math.random() - 0.5) * 30
          pos[i * 6]     = nx
          pos[i * 6 + 1] = 14
          pos[i * 6 + 3] = nx
          pos[i * 6 + 4] = 14 - DROP_LENGTH
        }
      }
      geometry.attributes.position.needsUpdate = true
      material.opacity = 0.1 + rainIntensity * 0.55

      // Crossfade background color
      const bg = new THREE.Color(currentScene.bgColor)
      renderer.setClearColor(bg, 1)

      // Fog transition
      const fogColor = new THREE.Color(currentScene.fogColor)
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.lerp(fogColor, 0.05)
        scene.fog.density += (currentScene.fogDensity - scene.fog.density) * 0.05
      }

      // Warm indoor light grows as we enter
      const indoorProgress = Math.max(0, Math.min(1, (progress - 0.28) / 0.14))
      warmLight.intensity = indoorProgress * 3

      // Floor fades out indoors
      floorMat.opacity = 0.85 * (1 - indoorProgress)

      // Camera: slight drift + approach animation
      camera.position.x = Math.sin(clock.elapsedTime * 0.1) * 0.2
      camera.position.y = Math.cos(clock.elapsedTime * 0.07) * 0.1

      const approachT = Math.min(1, Math.max(0, (progress - 0.14) / 0.14))
      const targetZ = 5 - approachT * 4  // 5 → 1 as approach progresses
      camera.position.z += (targetZ - camera.position.z) * 0.08

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.removeEventListener('resize', onResize)
      geometry.dispose()
      material.dispose()
      floorGeo.dispose()
      floorMat.dispose()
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
