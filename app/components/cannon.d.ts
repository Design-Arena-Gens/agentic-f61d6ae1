declare module '@react-three/cannon' {
  import { RefObject } from 'react'

  export interface PhysicsProps {
    children: React.ReactNode
    gravity?: [number, number, number]
  }

  export function Physics(props: PhysicsProps): JSX.Element

  export function useSphere(fn: () => any): [RefObject<any>, any]
  export function useBox(fn: () => any): [RefObject<any>, any]
}
