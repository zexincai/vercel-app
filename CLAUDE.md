# macOS Desktop — 代码规范

> 每次修改内容后请同步更新本文件。

## 项目简介

用 Next.js 实现的 macOS 风格交互式桌面，包含可拖拽图标、应用窗口管理、菜单栏、Dock 等功能。

**最后更新**: 2026-03-25

---

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Next.js | 16.x | React 框架，App Router |
| React | 19.x | UI 库 |
| TypeScript | 5.x | 类型检查 |
| Tailwind CSS | 4.x | 样式工具类 |
| Framer Motion | 11.x | 动画库 |
| clsx | 2.x | 条件 className 合并 |

---

## 目录结构

```
vercel-app/
├── app/
│   ├── globals.css       # 全局样式、CSS 设计 token、动画
│   ├── layout.tsx        # Root layout（Server Component）
│   └── page.tsx          # 入口页（仅渲染 Desktop）
├── components/
│   ├── Desktop.tsx       # 桌面主容器，管理应用状态
│   ├── MenuBar.tsx       # 顶部菜单栏（系统栏）
│   ├── Dock.tsx          # 底部 Dock 栏
│   ├── DesktopIcon.tsx   # 可拖拽桌面图标
│   ├── AppWindow.tsx     # 应用窗口（可拖拽、可最小化、可最大化）
│   └── apps/             # 各应用窗口内容
│       ├── FinderApp.tsx
│       ├── SafariApp.tsx
│       ├── NotesApp.tsx
│       ├── MusicApp.tsx
│       ├── CalendarApp.tsx
│       ├── MessagesApp.tsx
│       ├── SettingsApp.tsx
│       └── CalculatorApp.tsx
├── hooks/
│   └── useDrag.ts        # 通用拖拽 Hook（含边界约束）
└── CLAUDE.md             # 本文件
```

---

## 核心设计原则

### 1. Client / Server 组件边界

- `app/layout.tsx`、`app/page.tsx` 为 **Server Component**（无 `'use client'`）
- 所有使用 React hooks 或浏览器 API 的组件必须加 `'use client'`
- App 窗口内容通过 `next/dynamic` + `{ ssr: false }` 懒加载，避免 SSR 报错

### 2. 文件命名

| 类型 | 规范 | 示例 |
|------|------|------|
| 组件文件 | PascalCase | `DesktopIcon.tsx` |
| Hook 文件 | camelCase，以 `use` 开头 | `useDrag.ts` |
| App 内容组件 | PascalCase + `App` 后缀 | `FinderApp.tsx` |

### 3. TypeScript

- 所有 props 使用 `interface` 定义，不使用 `type`（除非是联合类型）
- 禁止使用 `any`，使用 `unknown` 或精确类型
- 组件 props 接口命名：`ComponentNameProps`

```typescript
// ✅ 正确
interface DesktopIconProps {
  id: string
  emoji: string
  onOpen: (id: string) => void
}

// ❌ 错误
const props: any = {}
```

### 4. 样式规范

- 优先使用 **Tailwind CSS 工具类**
- 复杂样式（渐变、backdrop-filter 等）使用内联 `style` 属性
- 全局可复用样式定义在 `app/globals.css` 的具名 CSS 类中（如 `.glass`、`.wallpaper`）
- 不允许创建独立的 `.module.css` 文件
- **字体**: 系统字体栈 `-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Helvetica Neue', sans-serif`

```tsx
// ✅ 正确：Tailwind 工具类 + 内联复杂样式
<div
  className="fixed top-0 flex items-center px-4"
  style={{ backdropFilter: 'blur(20px)', background: 'rgba(0,0,0,0.35)' }}
/>

// ❌ 错误：避免创建 module.css
import styles from './MenuBar.module.css'
```

### 5. 拖拽实现规范

所有拖拽功能使用 `hooks/useDrag.ts`：

```typescript
const { position, isDragging, ref, handlers, onClick } = useDrag(
  containerRef,  // 边界容器 ref，null 表示不限制
  { x: 100, y: 100 }  // 初始位置
)
```

- 使用 **Pointer Events**（`onPointerDown/Move/Up`），兼容鼠标和触摸
- 使用 `setPointerCapture` 确保拖拽流畅
- `onClick` 包装器用于区分拖拽和点击（移动 > 3px 视为拖拽）
- `containerRef` 传入时，图标不能超出容器边界

### 6. 窗口管理规范（Desktop.tsx）

窗口状态集中在 `Desktop.tsx` 管理：

```typescript
interface WindowState {
  id: string
  isMinimized: boolean
  zIndex: number
}
```

- `openApp(id)` — 打开或取消最小化，并置顶
- `closeApp(id)` — 从状态中移除窗口
- `minimizeApp(id)` — 最小化（配合 `AnimatePresence` 动画）
- `focusApp(id)` — 递增 `topZ`，将窗口置于最顶层

### 7. 动画规范

使用 **Framer Motion**：

```tsx
// 窗口开关动画
<motion.div
  initial={{ scale: 0.85, opacity: 0, y: 20 }}
  animate={{ scale: 1, opacity: 1, y: 0 }}
  exit={{ scale: 0.7, opacity: 0, y: 60 }}
  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
/>
```

- 拖拽时使用 `spring` 物理动画
- Dock hover 放大效果基于 `hoveredIndex` 计算 scale
- 窗口进出场动画使用 `AnimatePresence`

### 8. 新增 App 规范

新增应用需要修改以下文件：

1. **`components/apps/XxxApp.tsx`** — 创建应用内容组件
2. **`components/Desktop.tsx`** — 在 `APPS` 数组中添加配置，在 `ICON_POSITIONS` 中添加位置

App 配置示例：
```typescript
{
  id: 'myapp',          // 唯一 ID
  name: 'My App',       // 显示名称
  emoji: '🎮',          // 图标 emoji
  bg: 'linear-gradient(135deg, #色值1, #色值2)',  // 图标渐变背景
  defaultSize: { width: 600, height: 460 },        // 默认窗口尺寸
  content: <MyApp />,   // 窗口内容（lazy loaded）
}
```

---

## 设计 Token（CSS 变量）

定义在 `app/globals.css`：

| 类名 | 用途 |
|------|------|
| `.wallpaper` | 动态网格渐变壁纸 |
| `.glass` | 浅色磨砂玻璃效果 |
| `.glass-dark` | 深色磨砂玻璃效果 |
| `.glass-window` | 窗口内容区玻璃效果 |
| `.traffic-light-close/min/max` | 窗口交通灯按钮颜色 |

---

## 开发命令

```bash
npm run dev     # 启动开发服务器 http://localhost:3000
npm run build   # 生产构建
npm run lint    # ESLint 检查
```

---

## 修改记录

| 日期 | 内容 |
|------|------|
| 2026-03-25 | 初始版本：桌面图标、拖拽、8 个应用窗口、菜单栏、Dock |
