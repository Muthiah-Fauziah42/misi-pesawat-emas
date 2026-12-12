import React, { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { sound as S, voice, tunes, dialog, fx } from './audio'
export const titles = [
  '',
  'Halaman utama',
  'Kota Impian',
  'Studio Lukis',
  'Dapur Ceria',
  'Taman Foto',
  'Kebun Bahagia',
  'Radio Pesawat Ajaib',
  'Detektif Surat Rahasia',
  'Wartawan Cilik',
  'Bengkel Kata Ajaib',
  'Buku Impianku',
  'Festival Impian',
  'Cita-cita Rafi',
]
export const jobs = ['Pelukis', 'Koki', 'Fotografer', 'Petani'],
  icons = ['🎨', '👨‍🍳', '📷', '🌱'],
  codes = ['01', '10', '21', '30']
export const arrow = (i) => ['🎨', '🍲', '📷', '🥕', '📻', '✉️', '🎙️', '✏️', '📖', '🏅'][i - 3]
export const img = (i) => 'public/gambar/' + i + '.png'
export const box = (x, y, w, h) => ({ left: x + '%', top: y + '%', width: w + '%', height: h + '%' })
export function Btn({ children, act, kind = '', ...props }) {
  return (
    <button
      className={'btn ' + kind}
      onClick={(e) => {
        S.init()
        S.effect('ketuk', 0.44)
        act?.(e)
      }}
      {...props}
    >
      {children}
    </button>
  )
}
export function Zone({ p, name, act, children, cls = '', style = {}, ...attrs }) {
  return (
    <button
      className={'zone ' + cls}
      aria-label={name}
      title={name}
      style={{ ...box(...p), ...style }}
      onClick={(e) => {
        S.init()
        S.effect('ketuk', 0.28)
        act?.(e)
      }}
      {...attrs}
    >
      {children}
    </button>
  )
}
export function Panel({ title, close, children, wide = false }) {
  const r = useRef(null)
  useEffect(() => {
    const b = r.current
    b.showModal()
    const first = b.querySelector('input:not([type=range])')
    if (!first) b.querySelector('button')?.focus({ preventScroll: true })
    return () => b.close()
  }, [])
  return (
    <dialog
      ref={r}
      className={wide ? 'wide' : ''}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      aria-label={title}
    >
      <header>
        <h2>{title}</h2>
        <button className="close" aria-label="Tutup" onClick={close}>
          ×
        </button>
      </header>
      <section>{children}</section>
    </dialog>
  )
}
export function Ar({ id, text, click = true }) {
  const content = (
    <span lang="ar" dir="rtl">
      {text || voice(id)}
    </span>
  )
  return click && id ? (
    <button className="arabic" onClick={() => S.say(id)}>
      {content}
      <span aria-hidden="true">🔊</span>
    </button>
  ) : (
    content
  )
}
export function glitter(n = 16) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const root = document.querySelector('dialog[open]') || document.querySelector('.scene')
  if (!root) return
  for (let i = 0; i < n; i++) {
    let star = document.createElement('i')
    star.className = 'spark'
    star.textContent = '✦'
    root.appendChild(star)
    const x = root.clientWidth * (Math.random() - 0.5) * 0.86,
      y = root.clientHeight * (Math.random() - 0.5) * 0.91
    gsap.fromTo(
      star,
      { scale: 0.1, x: 0, y: 0 },
      {
        x,
        y,
        opacity: 0,
        scale: 1.5,
        rotation: 200,
        duration: 0.65 + Math.random() * 0.68,
        ease: 'power2.out',
        onComplete: () => star.remove(),
      },
    )
  }
}
export function Options({ close, scene }) {
  const [tab, setTab] = useState('Volume'),
    [lev, setLev] = useState({ ...S.levels }),
    [group, setGroup] = useState('Semua'),
    [playing, play] = useState('')
  function normal() {
    S.stop()
    S.music(tunes[(scene === 13 ? 10 : scene) - 1])
  }
  return (
    <Panel
      title="Suara & musik"
      close={() => {
        normal()
        close()
      }}
      wide
    >
      <div className="row">
        {['Volume', 'Musik', 'Karakter', 'Efek'].map((t) => (
          <Btn
            key={t}
            kind={tab === t ? 'active' : ''}
            act={() => {
              normal()
              play('')
              setTab(t)
            }}
          >
            {t}
          </Btn>
        ))}
      </div>
      {tab === 'Volume' ? (
        <>
          <div className="sliders">
            {Object.keys(lev).map((k, i) => (
              <label key={k}>
                {['Musik', 'Dialog', 'Efek'][i]}
                <input
                  type="range"
                  value={lev[k]}
                  step=".01"
                  min="0"
                  max="1"
                  onChange={(e) => {
                    const v = Number(e.target.value)
                    S.level(k, v)
                    setLev({ ...lev, [k]: v })
                  }}
                />
                <strong>{Math.round(100 * lev[k])}%</strong>
              </label>
            ))}
          </div>
          <div className="row">
            <Btn act={() => S.say('halo', 'sapa')}>Dengar contoh</Btn>
            <Btn
              act={() => {
                let l = { musik: 0.38, suara: 1, efek: 0.6 }
                for (let k in l) S.level(k, l[k])
                setLev(l)
              }}
            >
              Atur ulang
            </Btn>
          </div>
        </>
      ) : null}
      {tab === 'Karakter' && (
        <label>
          {' '}
          Pilih suara{' '}
          <select value={group} onChange={(e) => setGroup(e.target.value)}>
            {['Semua', 'Salma', 'Rafi', 'Mira', 'Ali', 'Bahasa Arab'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      )}
      {tab !== 'Volume' && (
        <div className={'grid ' + (tab === 'Karakter' ? 'one' : '')}>
          {(tab === 'Musik'
            ? tunes
            : tab === 'Efek'
              ? fx
              : Object.keys(dialog).filter(
                  (k) =>
                    group === 'Semua' ||
                    dialog[k].tokoh === group ||
                    (group === 'Bahasa Arab' && dialog[k].bahasa === 'ar'),
                )
          ).map((k, i) => (
            <button
              key={k}
              className={'line ' + (playing === k ? 'chosen' : '')}
              onClick={() => {
                play(k)
                tab === 'Musik' ? S.music(k) : tab === 'Efek' ? S.effect(k) : S.say(k)
              }}
            >
              ▶{' '}
              {tab === 'Musik' ? (
                titles[i + 1]
              ) : tab === 'Karakter' ? (
                <>
                  {dialog[k].tokoh}　<span lang={dialog[k].bahasa}>{voice(k)}</span>
                </>
              ) : (
                k
              )}
            </button>
          ))}
        </div>
      )}
    </Panel>
  )
}
export function Kamus({ close }) {
  return (
    <Panel title="Empat impian" close={close} wide>
      <p>Ketuk kata untuk mendengar. Tirukan bunyinya.</p>
      <div className="kamus">
        <b>Profesi</b>
        <b>Laki-laki</b>
        <b>Perempuan</b>
        {jobs.map((j, i) => (
          <React.Fragment key={j}>
            <b>
              {icons[i]} {j}
            </b>
            <Ar id={'kata-' + i + '0'} />
            <Ar id={'kata-' + i + '1'} />
          </React.Fragment>
        ))}
      </div>
    </Panel>
  )
}
export function Match({ finish, close }) {
  const order = [2, 3, 0, 1],
    asks = [0, 1, 2, 3],
    [i, next] = useState(0),
    [tip, msg] = useState('')
  return (
    <Panel title="Misteri empat gambar" close={close}>
      <p>Mana alat atau benda yang cocok?</p>
      <Ar id={'kata-' + codes[asks[i]]} />
      <div className="grid">
        {order.map((j) => (
          <Btn
            key={j}
            act={() => {
              if (j !== asks[i]) {
                S.say('lagi', 'kata-' + codes[asks[i]])
                msg('Coba dengarkan lagi.')
                return
              }
              S.effect('tepat')
              glitter()
              msg('')
              if (i === 3) finish()
              else {
                next(i + 1)
                S.say('kata-' + codes[asks[i + 1]])
              }
            }}
          >
            <span className="ico">{icons[j]}</span>
          </Btn>
        ))}
      </div>
      <p>{tip || 'Petunjuk ' + (i + 1) + ' dari 4'}</p>
    </Panel>
  )
}
export function Drawing({ src, save, example }) {
  const ref = useRef()
  useEffect(() => {
    let c = ref.current
    if (src) {
      let i = new Image()
      i.onload = () => c.getContext('2d').drawImage(i, 0, 0)
      i.src = src
    }
  }, [])
  function draw(e) {
    let c = ref.current,
      r = c.getBoundingClientRect(),
      x = ((e.clientX - r.left) * c.width) / r.width,
      y = ((e.clientY - r.top) * c.height) / r.height,
      ctx = c.getContext('2d')
    if (e.type === 'pointerdown') {
      c.setPointerCapture(e.pointerId)
      S.effect('pena', 0.3)
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + 0.4, y + 0.4)
    } else if (c.hasPointerCapture(e.pointerId)) ctx.lineTo(x, y)
    else return
    ctx.strokeStyle = '#08465c'
    ctx.lineWidth = 5
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.stroke()
  }
  return (
    <>
      <div className="draw">
        {example && (
          <div lang="ar" dir="rtl">
            {example}
          </div>
        )}
        <canvas
          ref={ref}
          width="1000"
          height="240"
          onPointerDown={draw}
          onPointerMove={draw}
          onPointerUp={() => save(ref.current.toDataURL())}
        />
      </div>
      <Btn
        act={() => {
          ref.current.getContext('2d').clearRect(0, 0, 1000, 240)
          save('')
          S.effect('hapus')
        }}
      >
        Hapus coretan
      </Btn>
    </>
  )
}
