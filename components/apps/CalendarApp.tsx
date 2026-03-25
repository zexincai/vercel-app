'use client'

import { useState } from 'react'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January','February','March','April','May','June',
                'July','August','September','October','November','December']

const EVENTS: Record<number, { title: string; color: string }[]> = {
  3:  [{ title: 'Team Meeting', color: '#007aff' }],
  8:  [{ title: 'Design Review', color: '#ff9500' }],
  15: [{ title: 'Product Launch', color: '#34c759' }],
  20: [{ title: 'Sprint Planning', color: '#af52de' }],
  25: [{ title: 'Today', color: '#ff3b30' }],
  28: [{ title: 'Deadline', color: '#ff3b30' }],
}

export default function CalendarApp() {
  const [year] = useState(2026)
  const [month, setMonth] = useState(2) // 0-indexed: March

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = 25

  const cells = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1
    return day > 0 && day <= daysInMonth ? day : null
  })

  return (
    <div className="flex h-full" style={{ fontFamily: '-apple-system, sans-serif' }}>
      {/* Mini sidebar */}
      <div className="w-40 border-r border-gray-200/60 bg-gray-50/60 p-3 flex-shrink-0">
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-2">Calendars</p>
        {['Personal', 'Work', 'Birthdays', 'Holidays'].map((cal, i) => (
          <div key={cal} className="flex items-center gap-2 py-1 cursor-default">
            <div className="w-2.5 h-2.5 rounded-sm" style={{
              background: ['#007aff','#34c759','#ff9500','#ff3b30'][i]
            }} />
            <span className="text-xs text-gray-700">{cal}</span>
          </div>
        ))}
      </div>

      {/* Calendar */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200/60">
          <h2 className="text-base font-semibold text-gray-900">
            {MONTHS[month]} {year}
          </h2>
          <div className="flex gap-1">
            <button
              onClick={() => setMonth((m) => (m - 1 + 12) % 12)}
              className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm transition-colors"
            >
              ‹
            </button>
            <button
              onClick={() => setMonth((m) => (m + 1) % 12)}
              className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 text-sm transition-colors"
            >
              ›
            </button>
          </div>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-gray-100">
          {DAYS.map((d) => (
            <div key={d} className="py-1 text-center text-xs font-medium text-gray-400">
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 flex-1">
          {cells.map((day, i) => (
            <div
              key={i}
              className={`border-b border-r border-gray-100/60 p-1 min-h-0 cursor-default hover:bg-blue-50/50 transition-colors ${
                !day ? 'bg-gray-50/40' : ''
              }`}
            >
              {day && (
                <>
                  <span
                    className={`inline-flex w-6 h-6 items-center justify-center rounded-full text-xs font-medium ${
                      day === today && month === 2
                        ? 'bg-red-500 text-white'
                        : 'text-gray-700'
                    }`}
                  >
                    {day}
                  </span>
                  {EVENTS[day]?.map((ev, j) => (
                    <div
                      key={j}
                      className="text-xs rounded px-1 mt-0.5 truncate text-white"
                      style={{ backgroundColor: ev.color }}
                    >
                      {ev.title}
                    </div>
                  ))}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
