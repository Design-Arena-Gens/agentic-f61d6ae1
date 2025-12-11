'use client'

import { useState, useEffect } from 'react'

interface UIProps {
  blockType: string
  setBlockType: (type: string) => void
}

const BLOCKS = [
  { type: 'grass', emoji: '🟩', name: 'Трава' },
  { type: 'dirt', emoji: '🟫', name: 'Земля' },
  { type: 'stone', emoji: '⬜', name: 'Камень' },
  { type: 'wood', emoji: '🟫', name: 'Дерево' },
  { type: 'leaves', emoji: '🟢', name: 'Листва' },
  { type: 'sand', emoji: '🟨', name: 'Песок' },
  { type: 'coal', emoji: '⬛', name: 'Уголь' },
  { type: 'iron', emoji: '⚪', name: 'Железо' },
  { type: 'gold', emoji: '🟡', name: 'Золото' },
]

export default function UI({ blockType, setBlockType }: UIProps) {
  const [isLocked, setIsLocked] = useState(false)

  useEffect(() => {
    const handlePointerLockChange = () => {
      setIsLocked(document.pointerLockElement !== null)
    }

    document.addEventListener('pointerlockchange', handlePointerLockChange)
    return () => document.removeEventListener('pointerlockchange', handlePointerLockChange)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const num = parseInt(e.key)
      if (num >= 1 && num <= BLOCKS.length) {
        setBlockType(BLOCKS[num - 1].type)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [setBlockType])

  return (
    <div className="ui-overlay">
      {isLocked && <div className="crosshair" />}

      <div className="info-panel">
        <h3>Minecraft Web Mod</h3>
        <p>Выбранный блок: {BLOCKS.find(b => b.type === blockType)?.name}</p>
        <p>Нажмите на экран для управления</p>
      </div>

      <div className="instructions">
        <h4>Управление:</h4>
        <ul>
          <li>WASD - движение</li>
          <li>Пробел - прыжок</li>
          <li>Мышь - взгляд</li>
          <li>ЛКМ - разрушить блок</li>
          <li>ПКМ - поставить блок</li>
          <li>1-9 - выбор блока</li>
          <li>ESC - выйти из режима</li>
        </ul>
      </div>

      <div className="toolbar">
        {BLOCKS.map((block, index) => (
          <div
            key={block.type}
            className={`tool-slot ${blockType === block.type ? 'active' : ''}`}
            onClick={() => setBlockType(block.type)}
            title={`${block.name} (${index + 1})`}
          >
            {block.emoji}
          </div>
        ))}
      </div>
    </div>
  )
}
