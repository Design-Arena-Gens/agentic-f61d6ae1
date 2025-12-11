'use client'

import dynamic from 'next/dynamic'

const Game = dynamic(() => import('./components/Game'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#87CEEB',
      color: 'white',
      fontSize: '24px'
    }}>
      Загрузка мира...
    </div>
  )
})

export default function Home() {
  return <Game />
}
