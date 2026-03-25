'use client'

import { RefObject } from 'react'
import { motion } from 'framer-motion'
import { useDrag } from '@/hooks/useDrag'

interface DesktopIconProps {
  id: string
  emoji: string
  label: string
  bg: string
  initialPosition: { x: number; y: number }
  containerRef: RefObject<HTMLElement | null>
  onOpen: (id: string) => void
}

export default function DesktopIcon({
  id,
  emoji,
  label,
  bg,
  initialPosition,
  containerRef,
  onOpen,
}: DesktopIconProps) {
  const { position, isDragging, ref, handlers, onClick } = useDrag(containerRef, initialPosition)

  return (
    <motion.div
      ref={ref}
      className="desktop-icon absolute flex flex-col items-center gap-1 cursor-default"
      style={{
        left: position.x,
        top: position.y,
        zIndex: isDragging ? 100 : 1,
        width: 80,
      }}
      animate={{ scale: isDragging ? 1.08 : 1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
      {...handlers}
      onClick={onClick(() => onOpen(id))}
    >
      {/* Icon */}
      <motion.div
        className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
        style={{
          background: bg,
          boxShadow: isDragging
            ? '0 12px 32px rgba(0,0,0,0.45), 0 4px 12px rgba(0,0,0,0.3)'
            : '0 4px 16px rgba(0,0,0,0.35)',
        }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {emoji}
      </motion.div>

      {/* Label */}
      <div
        className="px-1.5 py-0.5 rounded text-center"
        style={{
          background: 'rgba(0,0,0,0.3)',
          backdropFilter: 'blur(4px)',
        }}
      >
        <span
          className="text-white text-xs font-medium leading-tight"
          style={{
            textShadow: '0 1px 3px rgba(0,0,0,0.8)',
            display: 'block',
            maxWidth: 72,
            overflow: 'hidden',
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
          }}
        >
          {label}
        </span>
      </div>
    </motion.div>
  )
}
