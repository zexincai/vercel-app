'use client'

import { useState } from 'react'

const SONGS = [
  { id: 1, title: 'Blinding Lights', artist: 'The Weeknd', duration: '3:20', color: '#ff3366' },
  { id: 2, title: 'Shape of You', artist: 'Ed Sheeran', duration: '3:53', color: '#ff9900' },
  { id: 3, title: 'Levitating', artist: 'Dua Lipa', duration: '3:23', color: '#9b59b6' },
  { id: 4, title: 'Stay', artist: 'The Kid LAROI & Justin Bieber', duration: '2:21', color: '#2ecc71' },
  { id: 5, title: 'Peaches', artist: 'Justin Bieber', duration: '3:18', color: '#f39c12' },
]

export default function MusicApp() {
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [progress, setProgress] = useState(35)
  const song = SONGS[current]

  return (
    <div className="flex flex-col h-full bg-gray-900 text-white" style={{ fontFamily: '-apple-system, sans-serif' }}>
      {/* Now playing */}
      <div
        className="flex flex-col items-center justify-center pt-6 pb-4 px-6"
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${song.color}40 0%, transparent 70%)`,
        }}
      >
        {/* Album art */}
        <div
          className="w-28 h-28 rounded-2xl shadow-2xl mb-4 flex items-center justify-center text-5xl"
          style={{ background: `linear-gradient(135deg, ${song.color}, ${song.color}88)` }}
        >
          🎵
        </div>

        <h2 className="text-base font-bold mb-0.5">{song.title}</h2>
        <p className="text-sm text-gray-400">{song.artist}</p>

        {/* Progress */}
        <div className="w-full mt-4">
          <div className="relative h-1 bg-gray-700 rounded-full">
            <div
              className="absolute left-0 top-0 h-full rounded-full"
              style={{ width: `${progress}%`, backgroundColor: song.color }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md"
              style={{ left: `calc(${progress}% - 6px)` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>1:10</span>
            <span>3:20</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6 mt-3">
          <button className="text-gray-400 text-xl hover:text-white transition-colors"
            onClick={() => setCurrent((c) => (c - 1 + SONGS.length) % SONGS.length)}>
            ⏮
          </button>
          <button
            onClick={() => setPlaying((p) => !p)}
            className="w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-lg transition-transform hover:scale-105"
            style={{ backgroundColor: song.color }}
          >
            {playing ? '⏸' : '▶'}
          </button>
          <button className="text-gray-400 text-xl hover:text-white transition-colors"
            onClick={() => setCurrent((c) => (c + 1) % SONGS.length)}>
            ⏭
          </button>
        </div>
      </div>

      {/* Playlist */}
      <div className="flex-1 overflow-auto border-t border-gray-800">
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider px-4 py-2">
          Up Next
        </p>
        {SONGS.map((s, i) => (
          <div
            key={s.id}
            onClick={() => { setCurrent(i); setProgress(0) }}
            className={`flex items-center gap-3 px-4 py-2 cursor-pointer transition-colors hover:bg-gray-800/60 ${
              i === current ? 'bg-gray-800' : ''
            }`}
          >
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center text-base flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}80)` }}
            >
              🎵
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: i === current ? song.color : 'white' }}>
                {s.title}
              </p>
              <p className="text-xs text-gray-500 truncate">{s.artist}</p>
            </div>
            <span className="text-xs text-gray-500 flex-shrink-0">{s.duration}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
