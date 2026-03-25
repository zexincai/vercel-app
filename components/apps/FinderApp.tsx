'use client'

const SIDEBAR_ITEMS = [
  { icon: '🏠', label: 'Home' },
  { icon: '🖥', label: 'Desktop' },
  { icon: '📄', label: 'Documents' },
  { icon: '⬇️', label: 'Downloads' },
  { icon: '💼', label: 'Applications' },
  { icon: '🗑', label: 'Trash' },
]

const FILES = [
  { icon: '📁', name: 'Projects', size: '—', date: 'Mar 24' },
  { icon: '📁', name: 'Photos', size: '—', date: 'Mar 22' },
  { icon: '📁', name: 'Documents', size: '—', date: 'Mar 20' },
  { icon: '📄', name: 'Resume.pdf', size: '245 KB', date: 'Mar 18' },
  { icon: '🖼', name: 'wallpaper.jpg', size: '3.2 MB', date: 'Mar 15' },
  { icon: '📝', name: 'notes.txt', size: '12 KB', date: 'Mar 12' },
  { icon: '🎵', name: 'playlist.m3u', size: '4 KB', date: 'Mar 10' },
  { icon: '📦', name: 'Archive.zip', size: '120 MB', date: 'Mar 5' },
]

export default function FinderApp() {
  return (
    <div className="flex h-full" style={{ fontFamily: '-apple-system, sans-serif' }}>
      {/* Sidebar */}
      <div className="w-36 border-r border-gray-200/60 bg-gray-50/80 pt-2 flex-shrink-0">
        <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider px-3 mb-1">
          Favorites
        </p>
        {SIDEBAR_ITEMS.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-700 hover:bg-blue-500 hover:text-white rounded-md mx-1 cursor-default transition-colors"
          >
            <span className="text-base">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Main */}
      <div className="flex-1 overflow-auto">
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-gray-200/60 bg-gray-50/60">
          <button className="text-gray-400 text-lg hover:text-gray-600 transition-colors">‹</button>
          <button className="text-gray-400 text-lg hover:text-gray-600 transition-colors">›</button>
          <div className="flex-1 text-sm text-gray-500 text-center font-medium">Documents</div>
          <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-md px-2 py-0.5">
            <span className="text-gray-400 text-xs">🔍</span>
            <span className="text-gray-400 text-xs">Search</span>
          </div>
        </div>

        {/* File list header */}
        <div className="grid grid-cols-3 text-xs text-gray-400 font-medium px-4 py-1.5 border-b border-gray-100">
          <span>Name</span>
          <span>Date Modified</span>
          <span>Size</span>
        </div>

        {/* Files */}
        {FILES.map((file) => (
          <div
            key={file.name}
            className="grid grid-cols-3 items-center text-sm px-4 py-1.5 hover:bg-blue-50 cursor-default group"
          >
            <div className="flex items-center gap-2">
              <span className="text-base">{file.icon}</span>
              <span className="text-gray-800 group-hover:text-blue-600">{file.name}</span>
            </div>
            <span className="text-gray-400 text-xs">{file.date}</span>
            <span className="text-gray-400 text-xs">{file.size}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
