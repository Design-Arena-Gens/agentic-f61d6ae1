'use client'

import { useBox } from '@react-three/cannon'
import * as THREE from 'three'
import { useMemo } from 'react'

interface BlockProps {
  position: [number, number, number]
  type: string
  onClick?: (event: any) => void
}

const BLOCK_TEXTURES: Record<string, string> = {
  grass: '#5C8D3C',
  dirt: '#8B4513',
  stone: '#808080',
  wood: '#8B4513',
  leaves: '#228B22',
  sand: '#F4A460',
  water: '#4169E1',
  coal: '#1a1a1a',
  iron: '#C0C0C0',
  gold: '#FFD700',
  diamond: '#00FFFF',
  redstone: '#FF0000',
}

export default function Block({ position, type, onClick }: BlockProps) {
  const [ref] = useBox(() => ({
    type: 'Static',
    position,
    args: [1, 1, 1],
  }))

  const color = BLOCK_TEXTURES[type] || '#FFFFFF'

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 64
    const ctx = canvas.getContext('2d')!

    ctx.fillStyle = color
    ctx.fillRect(0, 0, 64, 64)

    // Add texture pattern
    ctx.strokeStyle = 'rgba(0,0,0,0.1)'
    ctx.lineWidth = 1
    for (let i = 0; i < 64; i += 8) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, 64)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(64, i)
      ctx.stroke()
    }

    return new THREE.CanvasTexture(canvas)
  }, [color])

  texture.magFilter = THREE.NearestFilter
  texture.minFilter = THREE.NearestFilter

  return (
    <mesh
      ref={ref as any}
      onClick={onClick}
      onContextMenu={onClick}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  )
}
