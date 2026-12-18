'use client'
import { CSSProperties, ReactNode, useEffect, useRef, useState } from 'react'
import { CaretDown } from '@phosphor-icons/react'
import { startDots } from '@/lib/dots'

type Item = { id: string; name: string; line: string; spin: string; img: string; copy: ReactNode }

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
// On phones there is no room for that: each skill is a folded glass card that opens on tap.
export default function Skills({ items }: { items: Item[] }) {
  const root = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [fold, setFold] = useState(false)
  const [open, setOpen] = useState<boolean[]>([]) // several can be open, so opening one never moves another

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

  useEffect(() => {
    const phone = matchMedia('(max-width: 760px)'), sync = () => setFold(phone.matches)
    sync(); phone.addEventListener('change', sync)
    // A link to a skill, such as See examples in the hero, opens its card.
    const unfold = (hash: string) => {
      const i = items.findIndex((s) => '#' + s.id === hash)
      if (i >= 0) setOpen((o) => { const n = [...o]; n[i] = true; return n })
    }
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#"]')
      if (a) unfold(a.getAttribute('href')!)
    }
    unfold(location.hash); document.addEventListener('click', click)
    return () => { phone.removeEventListener('change', sync); document.removeEventListener('click', click) }
  }, [items])
  const toggle = (i: number) => setOpen((o) => { const n = [...o]; n[i] = !n[i]; return n })

  // Keyboard focus can land on a link in a covered skill: bring that skill back.
  const reveal = (i: number) => {
    if (!fold && i < active) document.getElementById(items[i].id)?.scrollIntoView()
  }

  return (
    <div className={fold ? 'skills glass' : 'skills'} ref={root}>
      <nav className="index" aria-label="Skills">
        {items.map((s, i) => <a key={s.id} href={`#${s.id}`} aria-current={i === active || undefined}>{s.name}</a>)}
      </nav>
      <div className="stack">
        {fold && <div className="glow" aria-hidden />}
        {items.map((s, i) => (
          <div className="step" key={s.id} style={{ '--i': i } as CSSProperties}>
            <div className="mark" id={s.id} />
            <article className={fold && open[i] ? 'open' : undefined} onFocus={() => reveal(i)}>
              <div className="copy">
                <h3>
                  {fold ? (
                    <button type="button" aria-expanded={!!open[i]} aria-controls={`more-${s.id}`} onClick={() => toggle(i)}>
                      {s.name}<CaretDown size={18} weight="bold" aria-hidden />
                    </button>
                  ) : s.name}
                </h3>
                {fold ? <p className="line">{s.line}</p> : s.copy}
              </div>
              <Art spin={s.spin} img={s.img} play={fold || i === active || i === active + 1} />
              {fold && <div className="more" id={`more-${s.id}`}><div>{s.copy}</div></div>}
            </article>
          </div>
        ))}
      </div>
    </div>
  )
}
