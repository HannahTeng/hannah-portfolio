'use client'
import { useEffect, useRef, useState } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import { startDots } from '@/lib/dots'

type Item = { id: string; name: string; line: string; spin: string; img: string }

export default function Particles({ items }: { items: Item[] }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const slot = useRef<HTMLDivElement>(null)
  const show = useRef<(i: number) => void>(() => {})
  const [active, setActive] = useState(0) // the object on show
  const [open, setOpen] = useState(-1) // the unfolded card; -1 is all folded, as on arrival
  const [plain, setPlain] = useState(false)

  useEffect(() => {
    const hero = canvas.current!.parentElement!
    const dots = startDots({
      canvas: canvas.current!, slot: slot.current!, spins: items.map((i) => i.spin),
      hands: ['/spin/hand-left.webp', '/spin/hand-right.webp'], failed: () => setPlain(true),
      // Keep dots off the intro text, and dissolve them under the nav and behind the cards.
      zones: (h, width, dpr) => {
        const r = document.createRange(); r.selectNodeContents(hero.querySelector('.intro')!)
        const x = r.getBoundingClientRect()
        const c = hero.querySelector('.cards')!.getBoundingClientRect(), n = hero.querySelector('.nav')!.getBoundingClientRect()
        return [
          [0, (x.top - h.top - 14) * dpr, (x.right - h.left + 18) * dpr, (x.bottom - h.top + 14) * dpr],
          [c.left - h.left > h.width / 2 ? (c.left - h.left - 18) * dpr : width * 2, (n.bottom - h.top - 8) * dpr],
        ]
      },
    })
    if (!dots) { setPlain(true); return }
    show.current = dots.show
    return dots.stop
  }, [items])

  const pick = (i: number) => {
    setOpen(open === i ? -1 : i)
    if (open !== i) { setActive(i); show.current(i) }
  }
  return (
    <>
      <canvas ref={canvas} className="dots" aria-hidden />
      <div ref={slot} className="slot" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {plain && <img src={items[active].img} alt="" />}
      </div>
      <ul className="cards" aria-label="Skills">
        {items.map((s, i) => (
          <li key={s.id} className={i === open ? 'card open' : 'card'}>
            <h2>
              <button type="button" aria-expanded={i === open} aria-controls={`card-${s.id}`} onClick={() => pick(i)}>
                {s.name}<CaretDown size={20} weight="bold" aria-hidden />
              </button>
            </h2>
            <div className="fold" id={`card-${s.id}`}>
              <div>
                <p>{s.line}</p>
                <a href={`#${s.id}`}>See examples<span className="sr"> of {s.name}</span></a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
