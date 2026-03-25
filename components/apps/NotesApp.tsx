'use client'

import { useState } from 'react'

const NOTES = [
  { id: 1, title: '购物清单', preview: '牛奶、鸡蛋、面包、苹果...', date: '今天 10:30' },
  { id: 2, title: '项目计划', preview: '1. 设计原型 2. 开发 3. 测试...', date: '昨天 16:20' },
  { id: 3, title: '读书笔记', preview: '《人类简史》第三章 — 认知革命...', date: '3月22日' },
  { id: 4, title: '想法清单', preview: '做一个 macOS 风格的 Web 应用...', date: '3月20日' },
]

const NOTE_CONTENT: Record<number, string> = {
  1: '购物清单\n\n- 牛奶 × 2\n- 鸡蛋 × 1 打\n- 面包\n- 苹果 × 6\n- 香蕉\n- 酸奶\n- 矿泉水 × 6\n\n备注：尽量选有机产品',
  2: '项目计划\n\n1. 设计原型\n   - 确定需求\n   - 制作线框图\n   - UI 设计稿\n\n2. 开发阶段\n   - 搭建项目结构\n   - 实现核心功能\n   - 样式调整\n\n3. 测试\n   - 单元测试\n   - 端到端测试',
  3: '读书笔记\n\n《人类简史》第三章 — 认知革命\n\n约 7 万年前，智人经历了一次"认知革命"。\n大脑的突然变化使智人能够:\n- 传递关于不存在事物的信息\n- 发展出更复杂的社会结构\n- 使用语言讲述"虚构故事"',
  4: '想法清单\n\n做一个 macOS 风格的 Web 应用\n\n技术栈：\n- Next.js 16\n- TypeScript\n- Tailwind CSS v4\n- Framer Motion\n\n功能：\n- 拖拽图标\n- 窗口管理\n- 动画效果',
}

export default function NotesApp() {
  const [selected, setSelected] = useState(1)

  return (
    <div className="flex h-full" style={{ fontFamily: '-apple-system, sans-serif' }}>
      {/* Sidebar */}
      <div className="w-48 border-r border-gray-200/60 bg-yellow-50/40 overflow-auto flex-shrink-0">
        <div className="px-3 pt-2 pb-1">
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">iCloud</p>
        </div>
        {NOTES.map((note) => (
          <div
            key={note.id}
            onClick={() => setSelected(note.id)}
            className={`px-3 py-2 cursor-pointer border-b border-gray-100 transition-colors ${
              selected === note.id ? 'bg-yellow-200/60' : 'hover:bg-yellow-100/40'
            }`}
          >
            <p className="text-sm font-semibold text-gray-800 truncate">{note.title}</p>
            <p className="text-xs text-gray-500 truncate mt-0.5">{note.preview}</p>
            <p className="text-xs text-gray-400 mt-0.5">{note.date}</p>
          </div>
        ))}
      </div>

      {/* Editor */}
      <div className="flex-1 bg-white overflow-auto">
        <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 bg-gray-50/40">
          <div className="flex gap-3 text-gray-400 text-xs">
            <button className="hover:text-gray-600">𝐁</button>
            <button className="hover:text-gray-600 italic">𝐼</button>
            <button className="hover:text-gray-600 underline">U</button>
            <span>|</span>
            <button className="hover:text-gray-600">≡</button>
            <button className="hover:text-gray-600">⊞</button>
          </div>
        </div>
        <pre
          className="p-4 text-sm text-gray-800 whitespace-pre-wrap leading-relaxed"
          style={{ fontFamily: 'inherit' }}
        >
          {NOTE_CONTENT[selected]}
        </pre>
      </div>
    </div>
  )
}
