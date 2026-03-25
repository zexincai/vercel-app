'use client'

import { useState, useEffect } from 'react'

export default function MenuBar() {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')
  const [wifi, setWifi] = useState(true)

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
      )
      setDate(
        now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      )
    }
    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4"
      style={{
        height: 28,
        background: 'rgba(0,0,0,0.35)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      {/* Left: Apple logo + app menus */}
      <div className="flex items-center gap-3">
        <button className="text-white hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors">
          <AppleLogo />
        </button>
        {['Finder', 'File', 'Edit', 'View', 'Go', 'Window', 'Help'].map((item) => (
          <button
            key={item}
            className="text-white text-xs font-medium hover:bg-white/10 px-2 py-0.5 rounded transition-colors"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Right: system icons + time */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setWifi((w) => !w)}
          className="text-white hover:bg-white/10 px-1.5 py-0.5 rounded transition-colors"
        >
          <WifiIcon connected={wifi} />
        </button>
        <BatteryIcon level={78} />
        <div className="text-white text-xs font-medium tabular-nums select-none pl-1">
          {date}&nbsp;&nbsp;{time}
        </div>
      </div>
    </div>
  )
}

function AppleLogo() {
  return (
    <svg width="13" height="16" viewBox="0 0 13 16" fill="white">
      <path d="M12.5 11.9c-.3.7-.5 1.1-.9 1.7-.6.9-1.4 2.1-2.4 2.1-.9 0-1.1-.6-2.3-.6-1.2 0-1.5.6-2.4.6-1 0-1.7-1.1-2.3-2-.6-.8-1.1-2.2-1.1-3.5 0-2.3 1.5-3.5 2.9-3.5.8 0 1.5.5 2 .5s1.3-.6 2.3-.6c.9 0 2.3.5 3 1.8C9.5 9.3 9.9 10 9.9 11c0 .3 0 .6-.1.9h2.7zM8.8 2.1C9.3 1.5 9.6.7 9.6 0c0 0-.1 0-.1 0-.7.1-1.6.6-2.1 1.2C7 1.8 6.6 2.6 6.6 3.4c0 0 .1 0 .1 0 .8 0 1.6-.5 2.1-1.3z"/>
    </svg>
  )
}

function WifiIcon({ connected }: { connected: boolean }) {
  return (
    <svg width="15" height="12" viewBox="0 0 15 12" fill={connected ? 'white' : 'rgba(255,255,255,0.4)'}>
      <path d="M7.5 9a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm0-3.5c1.4 0 2.6.5 3.5 1.3L12.4 5.4C11.2 4.3 9.4 3.5 7.5 3.5S3.8 4.3 2.6 5.4l1.4 1.4C4.9 6 6.1 5.5 7.5 5.5zm0-3.5c2.3 0 4.3.9 5.8 2.3L14.7 3C12.9 1.2 10.3 0 7.5 0S2.1 1.2.3 3l1.4 1.4C3.2 2.9 5.2 2 7.5 2z"/>
    </svg>
  )
}

function BatteryIcon({ level }: { level: number }) {
  const w = Math.round((level / 100) * 18)
  const color = level < 20 ? '#ff3b30' : 'white'
  return (
    <div className="flex items-center gap-1">
      <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.8)' }}>{level}%</span>
      <svg width="22" height="12" viewBox="0 0 22 12">
        <rect x="0.5" y="0.5" width="19" height="11" rx="2.5" stroke="rgba(255,255,255,0.7)" strokeWidth="1" fill="none"/>
        <rect x="20" y="3.5" width="2" height="5" rx="1" fill="rgba(255,255,255,0.5)"/>
        <rect x="2" y="2" width={w} height="8" rx="1.5" fill={color}/>
      </svg>
    </div>
  )
}
