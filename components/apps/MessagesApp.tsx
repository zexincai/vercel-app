'use client'

import { useState } from 'react'

const CONTACTS = [
  { id: 1, name: 'Alice', msg: '明天见！😊', time: '10:30', unread: 2, color: '#34c759' },
  { id: 2, name: 'Bob', msg: '项目进展怎么样？', time: '昨天', unread: 0, color: '#007aff' },
  { id: 3, name: 'Carol', msg: '好的，收到了', time: '周一', unread: 0, color: '#ff9500' },
  { id: 4, name: 'David', msg: '你们下午有空吗？', time: '周日', unread: 1, color: '#af52de' },
]

const MESSAGES: Record<number, { from: string; text: string; mine: boolean; time: string }[]> = {
  1: [
    { from: 'Alice', text: '嘿，你在吗？', mine: false, time: '10:20' },
    { from: 'me', text: '在呢！什么事？', mine: true, time: '10:22' },
    { from: 'Alice', text: '明天有个聚会，你能来吗？', mine: false, time: '10:25' },
    { from: 'me', text: '当然！几点？', mine: true, time: '10:27' },
    { from: 'Alice', text: '晚上七点，老地方', mine: false, time: '10:29' },
    { from: 'Alice', text: '明天见！😊', mine: false, time: '10:30' },
  ],
  2: [
    { from: 'Bob', text: '项目文档发给你了', mine: false, time: '昨天 14:00' },
    { from: 'me', text: '收到，我看看', mine: true, time: '昨天 14:05' },
    { from: 'Bob', text: '项目进展怎么样？', mine: false, time: '昨天 16:30' },
  ],
}

export default function MessagesApp() {
  const [selected, setSelected] = useState(1)
  const [input, setInput] = useState('')

  return (
    <div className="flex h-full bg-white" style={{ fontFamily: '-apple-system, sans-serif' }}>
      {/* Contacts list */}
      <div className="w-48 border-r border-gray-200/60 bg-gray-50/60 overflow-auto flex-shrink-0">
        <div className="px-3 py-2 border-b border-gray-100">
          <div className="flex items-center gap-2 bg-gray-200/60 rounded-md px-2 py-1">
            <span className="text-gray-400 text-xs">🔍</span>
            <span className="text-gray-400 text-xs">搜索</span>
          </div>
        </div>
        {CONTACTS.map((c) => (
          <div
            key={c.id}
            onClick={() => setSelected(c.id)}
            className={`flex items-center gap-2 px-3 py-2 cursor-pointer transition-colors border-b border-gray-50 ${
              selected === c.id ? 'bg-blue-500' : 'hover:bg-gray-100'
            }`}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-medium text-sm flex-shrink-0"
              style={{ backgroundColor: c.color }}
            >
              {c.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <span className={`text-xs font-semibold ${selected === c.id ? 'text-white' : 'text-gray-800'}`}>
                  {c.name}
                </span>
                <span className={`text-xs ${selected === c.id ? 'text-white/70' : 'text-gray-400'}`}>
                  {c.time}
                </span>
              </div>
              <p className={`text-xs truncate mt-0.5 ${selected === c.id ? 'text-white/80' : 'text-gray-500'}`}>
                {c.msg}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Chat */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-200/60 bg-gray-50/40">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-medium"
            style={{ backgroundColor: CONTACTS.find((c) => c.id === selected)?.color }}
          >
            {CONTACTS.find((c) => c.id === selected)?.name[0]}
          </div>
          <span className="text-sm font-semibold text-gray-800">
            {CONTACTS.find((c) => c.id === selected)?.name}
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-auto p-3 space-y-2">
          {(MESSAGES[selected] || []).map((msg, i) => (
            <div key={i} className={`flex ${msg.mine ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[70%] rounded-2xl px-3 py-1.5 text-sm ${
                  msg.mine
                    ? 'bg-blue-500 text-white rounded-br-sm'
                    : 'bg-gray-200 text-gray-800 rounded-bl-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex items-center gap-2 px-3 py-2 border-t border-gray-200/60">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="iMessage"
            className="flex-1 text-sm bg-gray-100 rounded-full px-3 py-1.5 outline-none border border-transparent focus:border-blue-300"
          />
          <button className="w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs hover:bg-blue-600 transition-colors">
            ↑
          </button>
        </div>
      </div>
    </div>
  )
}
