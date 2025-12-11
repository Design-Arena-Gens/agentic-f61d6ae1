'use client'

import { Canvas } from '@react-three/fiber'
import { Sky, PointerLockControls } from '@react-three/drei'
import { Physics } from '@react-three/cannon'
import { Suspense, useState } from 'react'
import World from './World'
import Player from './Player'
import UI from './UI'

export default function Game() {
  const [blockType, setBlockType] = useState<string>('grass')

  return (
    <>
      <Canvas
        camera={{ fov: 75, near: 0.1, far: 1000 }}
        style={{ width: '100vw', height: '100vh' }}
      >
        <Sky sunPosition={[100, 20, 100]} />
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[50, 50, 25]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <Suspense fallback={null}>
          <Physics gravity={[0, -20, 0]}>
            <Player />
            <World blockType={blockType} />
          </Physics>
        </Suspense>
        <PointerLockControls />
      </Canvas>
      <UI blockType={blockType} setBlockType={setBlockType} />
    </>
  )
}
