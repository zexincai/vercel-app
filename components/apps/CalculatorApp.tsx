'use client'

import { useState } from 'react'

const BUTTONS = [
  ['AC', '+/-', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', '.', '='],
]

export default function CalculatorApp() {
  const [display, setDisplay] = useState('0')
  const [prev, setPrev] = useState<string | null>(null)
  const [op, setOp] = useState<string | null>(null)
  const [reset, setReset] = useState(false)

  const handleBtn = (btn: string) => {
    if (btn === 'AC') {
      setDisplay('0'); setPrev(null); setOp(null); setReset(false); return
    }
    if (btn === '+/-') { setDisplay((d) => String(-parseFloat(d))); return }
    if (btn === '%') { setDisplay((d) => String(parseFloat(d) / 100)); return }

    if (['÷', '×', '−', '+'].includes(btn)) {
      setPrev(display)
      setOp(btn)
      setReset(true)
      return
    }

    if (btn === '=') {
      if (prev === null || op === null) return
      const a = parseFloat(prev)
      const b = parseFloat(display)
      const ops: Record<string, number> = {
        '÷': a / b, '×': a * b, '−': a - b, '+': a + b,
      }
      const result = ops[op]
      setDisplay(String(parseFloat(result.toFixed(10))))
      setPrev(null); setOp(null); setReset(false)
      return
    }

    if (btn === '.') {
      if (display.includes('.') && !reset) return
      setDisplay((d) => (reset ? '0.' : d + '.'))
      setReset(false)
      return
    }

    setDisplay((d) => reset ? btn : d === '0' ? btn : d + btn)
    setReset(false)
  }

  const isOp = (btn: string) => ['÷', '×', '−', '+'].includes(btn)

  return (
    <div
      className="flex flex-col h-full bg-gray-900 select-none"
      style={{ fontFamily: '-apple-system, sans-serif' }}
    >
      {/* Display */}
      <div className="flex-1 flex items-end justify-end px-5 py-4">
        <span
          className="text-white font-light"
          style={{ fontSize: display.length > 9 ? '2rem' : '3rem', lineHeight: 1 }}
        >
          {parseFloat(display).toLocaleString('en-US', { maximumFractionDigits: 10 })}
        </span>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-1 p-2">
        {BUTTONS.flat().map((btn, i) => {
          const isSpecial = ['AC', '+/-', '%'].includes(btn)
          const isOperator = isOp(btn) || btn === '='
          const isWide = btn === '0'

          return (
            <button
              key={`${btn}-${i}`}
              onClick={() => handleBtn(btn)}
              className={`
                h-14 rounded-full text-lg font-medium transition-all
                active:scale-95 cursor-pointer
                ${isWide ? 'col-span-2 rounded-full justify-start pl-5 flex items-center' : ''}
                ${isOperator
                  ? 'bg-orange-400 text-white hover:bg-orange-300'
                  : isSpecial
                  ? 'bg-gray-400 text-black hover:bg-gray-300'
                  : 'bg-gray-700 text-white hover:bg-gray-600'}
              `}
              style={isWide ? { textAlign: 'left', paddingLeft: '1.5rem' } : {}}
            >
              {isWide ? (
                <span>0</span>
              ) : (
                btn
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
