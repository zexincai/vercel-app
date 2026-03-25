'use client'

import { useState, useRef, useCallback, RefObject } from 'react'

interface Position {
  x: number
  y: number
}

interface UseDragResult {
  position: Position
  isDragging: boolean
  ref: RefObject<HTMLDivElement | null>
  handlers: {
    onPointerDown: (e: React.PointerEvent) => void
    onPointerMove: (e: React.PointerEvent) => void
    onPointerUp: (e: React.PointerEvent) => void
  }
  onClick: (handler: () => void) => (e: React.MouseEvent) => void
}

export function useDrag(
  containerRef: RefObject<HTMLElement | null> | null,
  initialPosition: Position = { x: 0, y: 0 }
): UseDragResult {
  const [position, setPosition] = useState<Position>(initialPosition)
  const [isDragging, setIsDragging] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)
  const hasDraggedRef = useRef(false)
  const startRef = useRef<{
    mouseX: number
    mouseY: number
    elemX: number
    elemY: number
  } | null>(null)

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault()
      hasDraggedRef.current = false
      setIsDragging(true)
      startRef.current = {
        mouseX: e.clientX,
        mouseY: e.clientY,
        elemX: position.x,
        elemY: position.y,
      }
      ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    },
    [position]
  )

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!startRef.current) return

      const dx = e.clientX - startRef.current.mouseX
      const dy = e.clientY - startRef.current.mouseY

      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasDraggedRef.current = true
      }

      let newX = startRef.current.elemX + dx
      let newY = startRef.current.elemY + dy

      if (containerRef?.current && elementRef.current) {
        const container = containerRef.current.getBoundingClientRect()
        const elem = elementRef.current.getBoundingClientRect()
        newX = Math.max(0, Math.min(newX, container.width - elem.width))
        newY = Math.max(0, Math.min(newY, container.height - elem.height))
      }

      setPosition({ x: newX, y: newY })
    },
    [containerRef]
  )

  const onPointerUp = useCallback(() => {
    setIsDragging(false)
    startRef.current = null
  }, [])

  // Wrap click handlers to prevent firing after drag
  const onClick = useCallback(
    (handler: () => void) => (e: React.MouseEvent) => {
      e.stopPropagation()
      if (!hasDraggedRef.current) {
        handler()
      }
    },
    []
  )

  return {
    position,
    isDragging,
    ref: elementRef,
    handlers: { onPointerDown, onPointerMove, onPointerUp },
    onClick,
  }
}
