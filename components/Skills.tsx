'use client'
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import { startDots } from '@/lib/dots'

type Item = { id: string; name: string; spin: string; img: string; copy: ReactNode }

function Art({ spin, img, play }: { spin: string; img: string; play: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const slot = useRef<HTMLDivElement>(null)
  const dots = useRef<ReturnType<typeof startDots>>(null)
  const playing = useRef(play)
  const [plain, setPlain] = useState(false)

  useEffect(() => {
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      near.disconnect()
      dots.current = startDots({ canvas: canvas.current!, slot: slot.current!, spins: [spin], failed: () => setPlain(true) })
      if (dots.current) dots.current.play(playing.current)
      else setPlain(true)
    }, { rootMargin: '500px' })
    near.observe(canvas.current!)
    return () => { near.disconnect(); dots.current?.stop() }
  }, [spin])
  useEffect(() => { playing.current = play; dots.current?.play(play) }, [play])

  return (
    <div className="art" aria-hidden>
      <canvas ref={canvas} className="dots" />
      <div ref={slot} className="thing">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {plain && <img src={img} alt="" />}
      </div>
    </div>
  )
}

// Each skill slides over the one before it and leaves its title behind, so the titles stack up at the top.
export default function Skills({ items }: { items: Item[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const marks = Array.from(root.current!.querySelectorAll('.mark'))
    const passed = new Set<number>()
    const io = new IntersectionObserver((seen) => {
      for (const e of seen) {
        const i = marks.indexOf(e.target)
        if (e.isIntersecting) passed.add(i)
        else passed.delete(i)
      }
      setActive(Math.max(0, ...Array.from(passed)))
    }, { rootMargin: '99999px 0px -50% 0px' })
    marks.forEach((m) => io.observe(m))
    return () => io.disconnect()
  }, [])

  // Keyboard focus can land on a link in a covered skill: bring that skill back.
  const reveal = (i: number) => {
    if (i < active) document.getElementById(items[i].id)?.scrollIntoView()
  }

  return (
    <div className="skills" ref={root}>
      <nav className="index" aria-label="Skills">
        {items.map((s, i) => <a key={s.id} href={`#${s.id}`} aria-current={i === active || undefined}>{s.name}</a>)}
      </nav>
      <div className="stack">
        {items.map((s, i) => (
          <div className="step" key={s.id} style={{ '--i': i } as CSSProperties}>
            <div className="mark" id={s.id} />
            <article onFocus={() => reveal(i)}>
              <div className="copy"><h3>{s.name}</h3>{s.copy}</div>
              <Art spin={s.spin} img={s.img} play={i === active || i === active + 1} />
            </article>
          </div>
        ))}
      </div>
    </div>
  )
}
