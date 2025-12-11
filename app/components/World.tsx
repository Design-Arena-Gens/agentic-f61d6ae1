'use client'

import { useState, useCallback, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import Block from './Block'
import { Vector3 } from 'three'

interface WorldProps {
  blockType: string
}

interface BlockData {
  key: string
  position: [number, number, number]
  type: string
}

const WORLD_SIZE = 20
const WORLD_HEIGHT = 3

function generateInitialBlocks(): BlockData[] {
  const blocks: BlockData[] = []

  // Ground layer
  for (let x = -WORLD_SIZE; x < WORLD_SIZE; x++) {
    for (let z = -WORLD_SIZE; z < WORLD_SIZE; z++) {
      const height = Math.floor(Math.random() * 2)
      for (let y = 0; y <= height; y++) {
        const type = y === height ? 'grass' : 'dirt'
        blocks.push({
          key: `${x}-${y}-${z}`,
          position: [x, y, z],
          type
        })
      }
    }
  }

  // Add some trees
  for (let i = 0; i < 15; i++) {
    const x = Math.floor(Math.random() * WORLD_SIZE * 2) - WORLD_SIZE
    const z = Math.floor(Math.random() * WORLD_SIZE * 2) - WORLD_SIZE
    const treeHeight = 4

    // Trunk
    for (let y = 1; y <= treeHeight; y++) {
      blocks.push({
        key: `tree-${x}-${y}-${z}`,
        position: [x, y, z],
        type: 'wood'
      })
    }

    // Leaves
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        for (let dy = 0; dy <= 2; dy++) {
          if (Math.abs(dx) + Math.abs(dz) <= 2) {
            blocks.push({
              key: `leaves-${x + dx}-${treeHeight + dy}-${z + dz}`,
              position: [x + dx, treeHeight + dy, z + dz],
              type: 'leaves'
            })
          }
        }
      }
    }
  }

  // Add some stone patches
  for (let i = 0; i < 20; i++) {
    const x = Math.floor(Math.random() * WORLD_SIZE * 2) - WORLD_SIZE
    const z = Math.floor(Math.random() * WORLD_SIZE * 2) - WORLD_SIZE
    blocks.push({
      key: `stone-${x}-${z}`,
      position: [x, 0, z],
      type: 'stone'
    })
  }

  return blocks
}

export default function World({ blockType }: WorldProps) {
  const [blocks, setBlocks] = useState<BlockData[]>(() => generateInitialBlocks())
  const { camera } = useThree()

  const addBlock = useCallback((position: [number, number, number]) => {
    const key = `${position[0]}-${position[1]}-${position[2]}`
    if (!blocks.find(b => b.key === key)) {
      setBlocks(prev => [...prev, { key, position, type: blockType }])
    }
  }, [blocks, blockType])

  const removeBlock = useCallback((key: string) => {
    setBlocks(prev => prev.filter(b => b.key !== key))
  }, [])

  const handleBlockClick = useCallback((event: any, blockKey: string, blockPosition: [number, number, number]) => {
    event.stopPropagation()

    if (event.button === 0) { // Left click - remove
      removeBlock(blockKey)
    } else if (event.button === 2) { // Right click - add
      const face = event.face
      const normal = face.normal
      const newPosition: [number, number, number] = [
        blockPosition[0] + Math.round(normal.x),
        blockPosition[1] + Math.round(normal.y),
        blockPosition[2] + Math.round(normal.z)
      ]
      addBlock(newPosition)
    }
  }, [addBlock, removeBlock])

  return (
    <>
      {blocks.map(block => (
        <Block
          key={block.key}
          position={block.position}
          type={block.type}
          onClick={(e) => handleBlockClick(e, block.key, block.position)}
        />
      ))}
    </>
  )
}
