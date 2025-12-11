'use client'

import { useRef, useEffect } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { useSphere } from '@react-three/cannon'
import { Vector3 } from 'three'
import * as THREE from 'three'

const SPEED = 5
const JUMP_FORCE = 8

export default function Player() {
  const { camera } = useThree()
  const [ref, api] = useSphere(() => ({
    mass: 1,
    type: 'Dynamic',
    position: [0, 10, 0],
    args: [0.5],
  }))

  const velocity = useRef([0, 0, 0])
  const movement = useRef({ forward: false, backward: false, left: false, right: false, jump: false })

  useEffect(() => {
    const unsubscribe = api.velocity.subscribe((v: number[]) => (velocity.current = v))

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
          movement.current.forward = true
          break
        case 'KeyS':
          movement.current.backward = true
          break
        case 'KeyA':
          movement.current.left = true
          break
        case 'KeyD':
          movement.current.right = true
          break
        case 'Space':
          movement.current.jump = true
          break
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
          movement.current.forward = false
          break
        case 'KeyS':
          movement.current.backward = false
          break
        case 'KeyA':
          movement.current.left = false
          break
        case 'KeyD':
          movement.current.right = false
          break
        case 'Space':
          movement.current.jump = false
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('keyup', handleKeyUp)

    return () => {
      unsubscribe()
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('keyup', handleKeyUp)
    }
  }, [api])

  useFrame(() => {
    if (!ref.current) return

    const position = (ref.current as any).translation()
    camera.position.copy(new Vector3(position.x, position.y + 0.5, position.z))

    const direction = new Vector3()
    camera.getWorldDirection(direction)
    direction.y = 0
    direction.normalize()

    const sideDir = new Vector3()
    sideDir.crossVectors(camera.up, direction).normalize()

    const velocityVector = new Vector3()

    if (movement.current.forward) {
      velocityVector.add(direction.multiplyScalar(SPEED))
    }
    if (movement.current.backward) {
      velocityVector.add(direction.multiplyScalar(-SPEED))
    }
    if (movement.current.left) {
      velocityVector.add(sideDir.multiplyScalar(SPEED))
    }
    if (movement.current.right) {
      velocityVector.add(sideDir.multiplyScalar(-SPEED))
    }

    api.velocity.set(velocityVector.x, velocity.current[1], velocityVector.z)

    if (movement.current.jump && Math.abs(velocity.current[1]) < 0.1) {
      api.velocity.set(velocity.current[0], JUMP_FORCE, velocity.current[2])
    }
  })

  return null
}
