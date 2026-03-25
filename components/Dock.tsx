'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface DockApp {
  id: string
  emoji: string
  label: string
  bg: string
  isOpen: boolean
}

interface DockProps {
  apps: DockApp[]
  onOpen: (id: string) => void
}

export default function Dock({ apps, onOpen }: DockProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const getScale = (index: number) => {
    if (hoveredIndex === null) return 1
    const dist = Math.abs(index - hoveredIndex)
    if (dist === 0) return 1.5
    if (dist === 1) return 1.25
    if (dist === 2) return 1.1
    return 1
  }

  return (
    <div
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40"
      style={{ filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.4))' }}
    >
      <div
        className="flex items-end gap-1.5 px-3 py-2"
        style={{
          background: 'rgba(255,255,255,0.18)',
          backdropFilter: 'blur(24px) saturate(200%)',
          WebkitBackdropFilter: 'blur(24px) saturate(200%)',
          borderRadius: 18,
          border: '1px solid rgba(255,255,255,0.3)',
        }}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {apps.map((app, i) => (
          <motion.div
            key={app.id}
            className="relative flex flex-col items-center cursor-pointer"
            style={{ originY: 1 }}
            animate={{ scale: getScale(i) }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            onMouseEnter={() => setHoveredIndex(i)}
            onClick={() => onOpen(app.id)}
          >
            {/* App icon */}
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-md"
              style={{
                background: app.bg,
                boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              }}
            >
              {app.emoji}
            </div>

            {/* Open indicator dot */}
            {app.isOpen && (
              <div className="absolute -bottom-1.5 w-1 h-1 bg-white rounded-full opacity-80" />
            )}

            {/* Tooltip */}
            <AnimatePresence>
              {hoveredIndex === i && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.1 }}
                  className="absolute -top-9 px-2 py-1 text-xs text-white font-medium rounded-md whitespace-nowrap pointer-events-none"
                  style={{
                    background: 'rgba(0,0,0,0.75)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {app.label}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0"
                    style={{
                      borderLeft: '4px solid transparent',
                      borderRight: '4px solid transparent',
                      borderTop: '4px solid rgba(0,0,0,0.75)',
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
