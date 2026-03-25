'use client'

import { useRef, useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface AppWindowProps {
  id: string
  title: string
  emoji: string
  bg: string
  children: React.ReactNode
  zIndex: number
  isMinimized: boolean
  defaultSize?: { width: number; height: number }
  onClose: () => void
  onMinimize: () => void
  onFocus: () => void
}

export default function AppWindow({
  title,
  emoji,
  bg,
  children,
  zIndex,
  isMinimized,
  defaultSize = { width: 640, height: 480 },
  onClose,
  onMinimize,
  onFocus,
}: AppWindowProps) {
  const [pos, setPos] = useState(() => ({
    x: Math.random() * 200 + 100,
    y: Math.random() * 100 + 50,
  }))
  const [isMaximized, setIsMaximized] = useState(false)
  const dragging = useRef(false)
  const startRef = useRef({ mouseX: 0, mouseY: 0, winX: 0, winY: 0 })

  const onTitleBarPointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isMaximized) return
      onFocus()
      dragging.current = true
      startRef.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        winX: pos.x,
        winY: pos.y,
      }
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    },
    [pos, isMaximized, onFocus]
  )

  const onTitleBarPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!dragging.current) return
      const dx = e.clientX - startRef.current.mouseX
      const dy = e.clientY - startRef.current.mouseY
      const newX = Math.max(0, Math.min(startRef.current.winX + dx, window.innerWidth - defaultSize.width))
      const newY = Math.max(28, startRef.current.winY + dy)
      setPos({ x: newX, y: newY })
    },
    [defaultSize.width]
  )

  const onTitleBarPointerUp = useCallback(() => {
    dragging.current = false
  }, [])

  // Bring to front on click anywhere in the window
  const handleWindowMouseDown = useCallback(() => {
    onFocus()
  }, [onFocus])

  return (
    <AnimatePresence>
      {!isMinimized && (
        <motion.div
          key="window"
          initial={{ scale: 0.85, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.7, opacity: 0, y: 60 }}
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          onMouseDown={handleWindowMouseDown}
          style={{
            position: 'fixed',
            left: isMaximized ? 0 : pos.x,
            top: isMaximized ? 28 : pos.y,
            width: isMaximized ? '100%' : defaultSize.width,
            height: isMaximized ? 'calc(100vh - 28px - 80px)' : defaultSize.height,
            zIndex,
            borderRadius: isMaximized ? 0 : 12,
            overflow: 'hidden',
            boxShadow: '0 24px 80px rgba(0,0,0,0.45), 0 8px 24px rgba(0,0,0,0.3)',
          }}
          className="glass-window flex flex-col"
        >
          {/* Title bar */}
          <div
            className="flex items-center px-3 py-2 border-b select-none flex-shrink-0"
            style={{
              background: 'rgba(235,235,240,0.95)',
              borderColor: 'rgba(0,0,0,0.08)',
              cursor: isMaximized ? 'default' : 'move',
              height: 38,
            }}
            onPointerDown={onTitleBarPointerDown}
            onPointerMove={onTitleBarPointerMove}
            onPointerUp={onTitleBarPointerUp}
          >
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5 group" onPointerDown={(e) => e.stopPropagation()}>
              <button
                onClick={onClose}
                className="traffic-light-close w-3 h-3 rounded-full transition-colors flex items-center justify-center"
                title="Close"
              >
                <span className="opacity-0 group-hover:opacity-100 text-red-900 text-[8px] leading-none">✕</span>
              </button>
              <button
                onClick={onMinimize}
                className="traffic-light-min w-3 h-3 rounded-full transition-colors flex items-center justify-center"
                title="Minimize"
              >
                <span className="opacity-0 group-hover:opacity-100 text-yellow-900 text-[8px] leading-none">−</span>
              </button>
              <button
                onClick={() => setIsMaximized((m) => !m)}
                className="traffic-light-max w-3 h-3 rounded-full transition-colors flex items-center justify-center"
                title="Maximize"
              >
                <span className="opacity-0 group-hover:opacity-100 text-green-900 text-[8px] leading-none">+</span>
              </button>
            </div>

            {/* Title */}
            <div className="flex-1 flex items-center justify-center gap-1.5 pointer-events-none">
              <div
                className="w-4 h-4 rounded-md flex items-center justify-center text-xs"
                style={{ background: bg }}
              >
                {emoji}
              </div>
              <span className="text-xs font-semibold text-gray-700">{title}</span>
            </div>

            {/* Spacer to balance traffic lights */}
            <div className="w-14" />
          </div>

          {/* Window content */}
          <div className="flex-1 overflow-hidden" style={{ background: 'rgba(255,255,255,0.92)' }}>
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
