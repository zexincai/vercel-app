'use client'

export default function SafariApp() {
  return (
    <div className="flex flex-col h-full bg-white" style={{ fontFamily: '-apple-system, sans-serif' }}>
      {/* Tab bar */}
      <div className="flex items-center gap-1 px-3 pt-2 pb-1 bg-gray-100/80 border-b border-gray-200/60 overflow-x-auto">
        {['Apple', 'GitHub', 'Next.js'].map((tab, i) => (
          <div
            key={tab}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-t-md text-xs whitespace-nowrap cursor-default transition-colors ${
              i === 0
                ? 'bg-white border border-gray-200 border-b-white shadow-sm text-gray-800'
                : 'text-gray-500 hover:bg-gray-200/60'
            }`}
          >
            <span>{i === 0 ? '🍎' : i === 1 ? '🐙' : '▲'}</span>
            <span>{tab}</span>
            <span className="ml-1 text-gray-300 hover:text-gray-500">✕</span>
          </div>
        ))}
        <button className="ml-1 text-gray-400 hover:text-gray-600 text-sm px-1">+</button>
      </div>

      {/* URL bar */}
      <div className="flex items-center gap-2 px-3 py-2 bg-gray-50/80 border-b border-gray-200/40">
        <button className="text-gray-400 text-base">◀</button>
        <button className="text-gray-400 text-base">▶</button>
        <div className="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-1">
          <span className="text-green-500 text-xs">🔒</span>
          <span className="text-gray-600 text-sm">apple.com</span>
        </div>
        <button className="text-gray-400 text-sm">↻</button>
      </div>

      {/* Page content */}
      <div className="flex-1 overflow-auto p-4 bg-white">
        {/* Fake Apple homepage */}
        <div className="max-w-lg mx-auto">
          <div className="text-center mb-8">
            <div className="text-5xl mb-3">🍎</div>
            <h1 className="text-2xl font-semibold text-gray-900 mb-1">Apple</h1>
            <p className="text-gray-500 text-sm">Think Different.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { name: 'iPhone 16 Pro', desc: 'Hello, Apple Intelligence.', bg: 'from-gray-900 to-gray-700', color: 'white' },
              { name: 'MacBook Air', desc: 'Designed for Apple Intelligence.', bg: 'from-gray-100 to-gray-200', color: 'gray-800' },
              { name: 'iPad Pro', desc: 'Thin. Light. Pro.', bg: 'from-gray-800 to-gray-600', color: 'white' },
              { name: 'Apple Watch', desc: 'Your most personal device.', bg: 'from-red-900 to-red-700', color: 'white' },
            ].map((product) => (
              <div
                key={product.name}
                className={`rounded-2xl p-4 bg-gradient-to-br ${product.bg} cursor-pointer hover:scale-105 transition-transform`}
              >
                <p className={`text-xs font-semibold text-${product.color}/60 mb-0.5`}>New</p>
                <h3 className={`text-sm font-bold text-${product.color}`}>{product.name}</h3>
                <p className={`text-xs text-${product.color}/70 mt-0.5`}>{product.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
