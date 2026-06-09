'use client'

import { useState, useCallback } from 'react'
import Scene from '@/components/Scene'
import ScrollManager from '@/components/ScrollManager'

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0)

  const handleProgressChange = useCallback((progress: number) => {
    setScrollProgress(progress)
  }, [])

  return (
    <>
      {/* Three.js canvas — fixed background */}
      <Scene scrollProgress={scrollProgress} />

      {/* Scroll-driven narrative */}
      <ScrollManager onProgressChange={handleProgressChange} />
    </>
  )
}
