import { useState, ReactNode } from 'react'
import './SplitScreen.css'

interface SplitScreenProps {
  left: ReactNode
  right: ReactNode
  leftWidth?: number
  direction?: 'horizontal' | 'vertical'
}

export default function SplitScreen({
  left,
  right,
  leftWidth = 50,
  direction: initialDirection = 'horizontal',
}: SplitScreenProps) {
  const [direction, setDirection] = useState(initialDirection)

  return (
    <div className="splitscreen-wrapper">
      <button
        className="splitscreen-toggle"
        onClick={() => setDirection(d => d === 'horizontal' ? 'vertical' : 'horizontal')}
      >
        {direction === 'horizontal' ? '⬆ Układ pionowy' : '➡ Układ poziomy'}
      </button>
      <div
        className={`splitscreen splitscreen--${direction}`}
      >
        <div
          className="splitscreen-panel"
          style={direction === 'horizontal' ? { width: `${leftWidth}%` } : {}}
        >
          {left}
        </div>
        <div
          className="splitscreen-panel"
          style={direction === 'horizontal' ? { width: `${100 - leftWidth}%` } : {}}
        >
          {right}
        </div>
      </div>
    </div>
  )
}
