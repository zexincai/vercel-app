'use client'

import { useState } from 'react'

const SECTIONS = [
  { icon: '👤', label: 'Apple ID' },
  { icon: '🖥', label: 'General' },
  { icon: '🎨', label: 'Appearance' },
  { icon: '🔔', label: 'Notifications' },
  { icon: '🔒', label: 'Privacy & Security' },
  { icon: '🔋', label: 'Battery' },
  { icon: '📶', label: 'Wi-Fi' },
  { icon: '🖨', label: 'Printers' },
]

type Section = typeof SECTIONS[number]['label']

const CONTENT: Record<string, React.ReactNode> = {
  General: (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-700">General</h3>
      {[
        { label: 'Language', value: 'Chinese (Simplified)' },
        { label: 'Region', value: 'China Mainland' },
        { label: 'Date Format', value: 'YYYY/MM/DD' },
      ].map((item) => (
        <div key={item.label} className="flex justify-between items-center py-2 border-b border-gray-100">
          <span className="text-sm text-gray-700">{item.label}</span>
          <div className="flex items-center gap-1 text-sm text-blue-500">
            <span>{item.value}</span>
            <span>›</span>
          </div>
        </div>
      ))}
    </div>
  ),
  Appearance: (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-700">Appearance</h3>
      <div>
        <p className="text-xs text-gray-500 mb-2">Mode</p>
        <div className="flex gap-3">
          {['Light', 'Dark', 'Auto'].map((mode) => (
            <button
              key={mode}
              className={`flex-1 py-2 rounded-lg text-sm border-2 transition-colors ${
                mode === 'Dark'
                  ? 'border-blue-500 bg-blue-50 text-blue-600'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs text-gray-500 mb-2">Accent Color</p>
        <div className="flex gap-2">
          {['#007aff','#34c759','#ff9500','#ff3b30','#af52de','#ff2d55'].map((color) => (
            <div
              key={color}
              className="w-7 h-7 rounded-full cursor-pointer hover:scale-110 transition-transform border-2 border-white shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  ),
  'Wi-Fi': (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Wi-Fi</h3>
      <div className="flex items-center justify-between py-2">
        <span className="text-sm text-gray-700">Wi-Fi</span>
        <div className="w-10 h-6 bg-green-500 rounded-full relative cursor-pointer">
          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
        </div>
      </div>
      {['HomeNetwork_5G', 'Office_WiFi', 'Coffee_Shop', 'iPhone Hotspot'].map((net, i) => (
        <div key={net} className="flex items-center gap-2 py-2 border-b border-gray-100 cursor-pointer hover:bg-gray-50 rounded">
          <span className="text-gray-600">📶</span>
          <span className="flex-1 text-sm text-gray-800">{net}</span>
          {i === 0 && <span className="text-blue-500 text-xs font-medium">Connected</span>}
          <span className="text-gray-300">›</span>
        </div>
      ))}
    </div>
  ),
}

export default function SettingsApp() {
  const [selected, setSelected] = useState<Section>('General')
  const content = CONTENT[selected] || (
    <div className="flex items-center justify-center h-full">
      <p className="text-gray-400 text-sm">{selected} settings</p>
    </div>
  )

  return (
    <div className="flex h-full" style={{ fontFamily: '-apple-system, sans-serif' }}>
      {/* Sidebar */}
      <div className="w-40 border-r border-gray-200/60 bg-gray-50/60 overflow-auto flex-shrink-0">
        <div className="px-3 py-2">
          <div className="flex items-center gap-2 bg-gray-200/60 rounded-md px-2 py-1 mb-2">
            <span className="text-gray-400 text-xs">🔍</span>
            <span className="text-gray-400 text-xs">Search</span>
          </div>
        </div>
        {SECTIONS.map((sec) => (
          <div
            key={sec.label}
            onClick={() => setSelected(sec.label as Section)}
            className={`flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors rounded-md mx-1 mb-0.5 ${
              selected === sec.label ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-200/60'
            }`}
          >
            <span>{sec.icon}</span>
            <span className="text-xs">{sec.label}</span>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 p-4 overflow-auto bg-white">{content}</div>
    </div>
  )
}
