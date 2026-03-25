'use client'

import { useRef, useState, useCallback } from 'react'
import MenuBar from './MenuBar'
import Dock from './Dock'
import DesktopIcon from './DesktopIcon'
import AppWindow from './AppWindow'
import dynamic from 'next/dynamic'

// Lazy-load app content
const FinderApp = dynamic(() => import('./apps/FinderApp'), { ssr: false })
const SafariApp = dynamic(() => import('./apps/SafariApp'), { ssr: false })
const NotesApp = dynamic(() => import('./apps/NotesApp'), { ssr: false })
const MusicApp = dynamic(() => import('./apps/MusicApp'), { ssr: false })
const CalendarApp = dynamic(() => import('./apps/CalendarApp'), { ssr: false })
const MessagesApp = dynamic(() => import('./apps/MessagesApp'), { ssr: false })
const SettingsApp = dynamic(() => import('./apps/SettingsApp'), { ssr: false })
const CalculatorApp = dynamic(() => import('./apps/CalculatorApp'), { ssr: false })

// ─── App definitions ────────────────────────────────────────────────────────

interface AppDef {
  id: string
  name: string
  emoji: string
  bg: string
  defaultSize?: { width: number; height: number }
  content: React.ReactNode
}

const APPS: AppDef[] = [
  {
    id: 'finder',
    name: 'Finder',
    emoji: '🗂',
    bg: 'linear-gradient(135deg, #1d8cf0, #3a5ae9)',
    defaultSize: { width: 660, height: 460 },
    content: <FinderApp />,
  },
  {
    id: 'safari',
    name: 'Safari',
    emoji: '🧭',
    bg: 'linear-gradient(135deg, #1a8ffe, #38dcfe)',
    defaultSize: { width: 680, height: 500 },
    content: <SafariApp />,
  },
  {
    id: 'notes',
    name: 'Notes',
    emoji: '📝',
    bg: 'linear-gradient(135deg, #f7c948, #f5a623)',
    defaultSize: { width: 580, height: 440 },
    content: <NotesApp />,
  },
  {
    id: 'music',
    name: 'Music',
    emoji: '🎵',
    bg: 'linear-gradient(135deg, #ff3e79, #a54eff)',
    defaultSize: { width: 340, height: 500 },
    content: <MusicApp />,
  },
  {
    id: 'calendar',
    name: 'Calendar',
    emoji: '📅',
    bg: 'linear-gradient(135deg, #ff3b30, #ff6b6b)',
    defaultSize: { width: 620, height: 460 },
    content: <CalendarApp />,
  },
  {
    id: 'messages',
    name: 'Messages',
    emoji: '💬',
    bg: 'linear-gradient(135deg, #28cd41, #34e06e)',
    defaultSize: { width: 580, height: 460 },
    content: <MessagesApp />,
  },
  {
    id: 'settings',
    name: 'System Settings',
    emoji: '⚙️',
    bg: 'linear-gradient(135deg, #8a8a8a, #636363)',
    defaultSize: { width: 600, height: 440 },
    content: <SettingsApp />,
  },
  {
    id: 'calculator',
    name: 'Calculator',
    emoji: '🧮',
    bg: 'linear-gradient(135deg, #2c2c2e, #1c1c1e)',
    defaultSize: { width: 280, height: 440 },
    content: <CalculatorApp />,
  },
]

// Desktop icon grid positions (col × row layout)
const ICON_POSITIONS: Record<string, { x: number; y: number }> = {
  finder:     { x: 40,  y: 60 },
  safari:     { x: 140, y: 60 },
  notes:      { x: 240, y: 60 },
  music:      { x: 340, y: 60 },
  calendar:   { x: 440, y: 60 },
  messages:   { x: 40,  y: 200 },
  settings:   { x: 140, y: 200 },
  calculator: { x: 240, y: 200 },
}

// ─── Window state ────────────────────────────────────────────────────────────

interface WindowState {
  id: string
  isMinimized: boolean
  zIndex: number
}

// ─── Desktop ─────────────────────────────────────────────────────────────────

export default function Desktop() {
  const desktopRef = useRef<HTMLDivElement>(null)
  const [windows, setWindows] = useState<WindowState[]>([])
  const [topZ, setTopZ] = useState(100)

  const openApp = useCallback(
    (id: string) => {
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id)
        if (existing) {
          // Un-minimize and bring to front
          const newZ = topZ + 1
          setTopZ(newZ)
          return prev.map((w) =>
            w.id === id ? { ...w, isMinimized: false, zIndex: newZ } : w
          )
        }
        const newZ = topZ + 1
        setTopZ(newZ)
        return [...prev, { id, isMinimized: false, zIndex: newZ }]
      })
    },
    [topZ]
  )

  const closeApp = useCallback((id: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== id))
  }, [])

  const minimizeApp = useCallback((id: string) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMinimized: true } : w))
    )
  }, [])

  const focusApp = useCallback(
    (id: string) => {
      setTopZ((z) => {
        const newZ = z + 1
        setWindows((prev) =>
          prev.map((w) => (w.id === id ? { ...w, zIndex: newZ } : w))
        )
        return newZ
      })
    },
    []
  )

  const dockApps = APPS.map((app) => ({
    id: app.id,
    emoji: app.emoji,
    label: app.name,
    bg: app.bg,
    isOpen: windows.some((w) => w.id === app.id),
  }))

  return (
    <div className="relative w-full h-full overflow-hidden select-none wallpaper">
      {/* Subtle grain overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.4,
          zIndex: 0,
        }}
      />

      {/* Menu bar */}
      <MenuBar />

      {/* Desktop area */}
      <div
        ref={desktopRef}
        className="absolute"
        style={{ top: 28, bottom: 90, left: 0, right: 0 }}
      >
        {APPS.filter((app) => ICON_POSITIONS[app.id]).map((app) => (
          <DesktopIcon
            key={app.id}
            id={app.id}
            emoji={app.emoji}
            label={app.name}
            bg={app.bg}
            initialPosition={ICON_POSITIONS[app.id]}
            containerRef={desktopRef as React.RefObject<HTMLElement | null>}
            onOpen={openApp}
          />
        ))}
      </div>

      {/* App windows */}
      {windows.map((win) => {
        const app = APPS.find((a) => a.id === win.id)
        if (!app) return null
        return (
          <AppWindow
            key={app.id}
            id={app.id}
            title={app.name}
            emoji={app.emoji}
            bg={app.bg}
            zIndex={win.zIndex}
            isMinimized={win.isMinimized}
            defaultSize={app.defaultSize}
            onClose={() => closeApp(app.id)}
            onMinimize={() => minimizeApp(app.id)}
            onFocus={() => focusApp(app.id)}
          >
            {app.content}
          </AppWindow>
        )
      })}

      {/* Dock */}
      <Dock apps={dockApps} onOpen={openApp} />
    </div>
  )
}
