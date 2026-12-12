import React, { useState, useRef, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { gsap } from 'gsap'
import { sound as S, voice, tunes } from './audio'
import { titles, box, Zone, Btn, Panel, glitter, Options, Kamus, Match, img, icons, arrow } from './common'
import { Job } from './professions'
import { Listen, Letter, Interview, Words, Write } from './language'
import { Book, Festival, Teacher } from './book'
import './style.css'
const key = 'misi-emas-v1'
const blank = { name: 'Penjelajah', g: 1, job: 0, like: 0, done: {}, last: 2, paint: {}, intro: false }
let db
function startup() {
  try {
    return { ...blank, ...JSON.parse(localStorage.getItem(key) || '{}') }
  } catch {
    return blank
  }
}
function App() {
  const [p, set] = useState(startup),
    [scene, change] = useState(1),
    [panel, show] = useState(''),
    [toast, msg] = useState(''),
    [view, V] = useState(false)
  let timer = useRef(),
    stage = useRef(),
    last = useRef(0),
    profile = useRef(p)
  function tip(s) {
    msg(s)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => msg(''), 2650)
  }
  function patch(v) {
    const next = { ...profile.current, ...v, updated: Date.now() }
    profile.current = next
    set(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      if (!db) tip('Perangkat ini tidak bisa menyimpan progres.')
    }
    if (db)
      try {
        db.transaction('game', 'readwrite').objectStore('game').put(next, 'profile')
      } catch {}
  }
  function mark(i) {
    patch({ done: { ...profile.current.done, [i]: true } })
  }
  function close() {
    show('')
    S.stop()
  }
  function go(n) {
    S.init()
    S.stop()
    S.effect(n === 11 ? 'kertas' : n === 12 ? 'hadiah' : n === 2 ? 'pesawat' : 'layar', 0.53)
    msg('')
    show('')
    last.current++
    change(n)
    if (n !== 1) patch({ last: n })
    S.music(tunes[(n === 13 ? 10 : n) - 1])
    const welcome = [
      null,
      null,
      'peta',
      'lukis',
      'wortel',
      'kamera',
      'tanam',
      'radio',
      'mira',
      'tanya',
      'susun',
      'buku',
      'festival',
      ['baca', 'ingin-10'],
    ]
    if (welcome[n]) S.say(410, ...[welcome[n]].flat())
    if (n === 5) S.effect('burung', 0.34)
    if (n === 4) S.effect('didih', 0.37)
    if (n === 12) glitter(32)
  }
  useEffect(() => {
    function warning(e) {
      tip('Audio belum termuat. Pastikan seluruh ZIP sudah diekstrak.')
      console.warn(e.detail)
    }
    window.addEventListener('mpe-error', warning)
    try {
      let q = indexedDB.open(key, 1)
      q.onupgradeneeded = () => q.result.createObjectStore('game')
      q.onsuccess = () => {
        db = q.result
        let r = db.transaction('game').objectStore('game').get('profile')
        r.onsuccess = () => {
          if (r.result?.updated > (profile.current.updated || 0)) {
            profile.current = r.result
            set(r.result)
          }
        }
      }
    } catch {}
    return () => window.removeEventListener('mpe-error', warning)
  }, [])
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo('.screen', { opacity: 0.56 }, { opacity: 1, duration: 0.31 })
    const pos = {
      1: [49, 42],
      2: [52, 44],
      3: [87, 74],
      4: [86, 74],
      5: [87, 73],
      6: [86, 74],
      7: [51, 23],
      8: [85, 45],
      9: [51, 55],
      10: [88, 26],
      11: [93, 68],
      12: [54, 30],
      13: [88, 26],
    }[scene]
    const k = setInterval(() => {
      if (document.hidden || document.querySelector('dialog')) return
      const star = document.createElement('i')
      star.className = 'twinkle'
      star.textContent = '✦'
      star.style.left = pos[0] + Math.random() * 11 - 6 + '%'
      star.style.top = pos[1] + Math.random() * 6 - 3 + '%'
      stage.current?.appendChild(star)
      gsap.fromTo(
        star,
        { scale: 0, opacity: 0 },
        {
          opacity: 1,
          scale: 1,
          y: -8,
          duration: 0.7,
          repeat: 1,
          yoyo: true,
          onComplete: () => star.remove(),
        },
      )
    }, 755)
    return () => clearInterval(k)
  }, [scene])
  const total = [3, 4, 5, 6].filter((i) => p.done[i]).length
  const props = { scene, go, p, patch, tip, mark }
  const Sound = () => {
    S.init()
    S.stop()
    if (!S.current) S.music('beranda')
    show('options')
  }
  const extra =
    { 7: Listen, 8: Letter, 9: Interview, 10: Words, 11: Book, 12: Festival, 13: Write }[scene] || Job
  function birthday() {
    S.init()
    S.music('beranda')
    S.effect('pesawat', 0.47)
    show('hello')
    S.say('halo', 'sapa', 'pesawat', 'surat')
  }
  const [name, setName] = useState(p.name === 'Penjelajah' ? '' : p.name)
  const nav = () => {
    S.stop()
    show('menu')
  }
  return (
    <main
      ref={stage}
      className={'scene s' + scene}
      aria-label={titles[scene]}
      onPointerDown={() => {
        S.init()
        if (!S.current) S.music('beranda')
      }}
    >
      <img draggable="false" className="screen" src={img(scene)} alt={titles[scene]} />
      {scene === 1 ? (
        <>
          <Zone name="Mulai Bermain" cls="start" p={[29.5, 68.3, 40.7, 14]} act={birthday} />
          <Zone
            name="Lanjutkan"
            p={[23, 85.2, 17.5, 9.9]}
            act={() => (p.updated ? go(p.last || 2) : birthday())}
          />
          <Zone name="Koleksiku" p={[41, 85, 16.7, 10]} act={() => show('collect')} />
          <Zone name="Panduan" p={[58, 85, 18, 10]} act={nav} />
          <Zone
            name="Layar penuh"
            p={[93.4, 2.2, 5.8, 9.5]}
            act={async () => {
              try {
                if (document.fullscreenElement) await document.exitFullscreen()
                else await document.documentElement.requestFullscreen()
              } catch {
                tip('Putar ponsel ke posisi mendatar.')
              }
            }}
          />
          <Zone
            name="Pesawat emas"
            p={[42, 32, 17, 17]}
            act={() => {
              S.effect('pesawat')
              glitter()
              S.say('pesawat')
            }}
          />
        </>
      ) : (
        <>
          <Zone
            name={scene === 2 ? 'Beranda' : 'Peta'}
            p={[1, 1.5, scene === 2 ? 6 : 12, 10]}
            act={() => go(scene === 2 ? 1 : 2)}
          />
          <Zone name="Daftar misi" p={[93, 1.5, 6, 10.5]} act={nav} />
        </>
      )}
      <Zone name="Suara dan musik" p={[86.3, 1, 6.7, 11]} act={Sound} />
      {scene === 2 && (
        <>
          <Zone name="Koleksiku" p={[8, 2, 11, 10]} act={() => show('collect')}>
            {total > 0 && <span className="progress">{total}/4</span>}
          </Zone>
          {[
            [12, 13, 27, 34],
            [63, 15, 26, 32],
            [63, 48, 29, 41],
            [8, 48, 30, 41],
          ].map((p1, i) => (
            <Zone name={titles[3 + i]} key={i} p={p1} act={() => go(3 + i)}>
              {p.done[i + 3] && <b className="tick">★</b>}
            </Zone>
          ))}
          <Zone name="Lihat semua misi" p={[41, 32, 19, 27]} act={nav} />
          <Zone
            name="Misi selanjutnya"
            p={[33, 84, 34, 14]}
            act={() => go(Array.from({ length: 10 }, (_, i) => 3 + i).find((i) => !p.done[i]) || 12)}
          >
            {total === 4 && <span className="progress wideProgress">Lanjutkan misi ▶</span>}
          </Zone>
        </>
      )}
      {scene > 2 && React.createElement(extra, { ...props, key: scene + '-' + last.current })}
      {panel === 'hello' && (
        <Panel title="Pesawat kertas emas" close={close}>
          <p>Salma dan Rafi menemukan surat di sayap pesawat. Kalau sudah besar, kamu mau jadi apa?</p>
          <input
            aria-label="Nama panggilan"
            value={name}
            maxLength="26"
            placeholder="Nama panggilanmu"
            onChange={(e) => setName(e.target.value)}
          />
          <div className="row">
            <Btn
              kind={p.g === 1 ? 'active' : ''}
              act={() => {
                patch({ g: 1 })
                S.say('halo')
              }}
            >
              👧🏻 Salma
            </Btn>
            <Btn
              kind={p.g === 0 ? 'active' : ''}
              act={() => {
                patch({ g: 0 })
                S.say('sapa')
              }}
            >
              👦🏻 Rafi
            </Btn>
          </div>
          <div className="row">
            <Btn act={birthday}>Dengar lagi</Btn>
            <Btn
              kind="active"
              act={() => {
                patch({ name: name.trim() || 'Penjelajah', intro: true })
                show('match')
                S.say('rahasia', 'kata-01')
              }}
            >
              Buka surat
            </Btn>
          </div>
          <button
            className="text"
            onClick={() => {
              patch({ name: name.trim() || 'Penjelajah' })
              go(2)
            }}
          >
            Langsung ke peta
          </button>
        </Panel>
      )}
      {panel === 'match' && (
        <Match
          finish={() => {
            mark(1)
            go(2)
          }}
          close={close}
        />
      )}
      {panel === 'options' && <Options close={close} scene={scene} />}
      {panel === 'menu' && (
        <Panel title="Panduan petualangan" wide close={close}>
          <p>
            Ketuk pesawat di peta untuk memilih misi. Ketuk pengeras suara untuk mengatur musik atau mendengar
            dialog.
          </p>
          <div className="grid nav">
            {titles.slice(1, 13).map((v, i) => (
              <button className="line" key={v} onClick={() => go(i + 1)}>
                {p.done[i + 1] ? '✅' : i < 2 ? ['🏡', '🗺️'][i] : arrow(i + 1)} {v}
              </button>
            ))}
          </div>
          <div className="row">
            <Btn act={() => show('match')}>Empat petunjuk</Btn>
            <Btn act={() => show('kamus')}>Kamus</Btn>
            <Btn act={() => show('teacher')}>Ruang guru</Btn>
            <Btn act={Sound}>Audio</Btn>
          </div>
          <small>
            Progres tersimpan di perangkat ini. Gunakan posisi mendatar di ponsel. Untuk satu anak per profil
            peramban.
          </small>
        </Panel>
      )}
      {panel === 'kamus' && <Kamus close={close} />}
      {panel === 'teacher' && <Teacher {...props} close={close} />}
      {panel === 'collect' && (
        <Panel title={'Koleksi ' + p.name} close={close}>
          <div className="grid">
            {icons.map((k, i) => (
              <Btn key={k} act={() => go(i + 3)}>
                {k} {titles[i + 3]} {p.done[i + 3] ? '★' : ''}
              </Btn>
            ))}
          </div>
          <p>{total}/4 lencana profesi</p>
          {p.done[5] && (
            <div className="photos">
              {[48, 71, 70].map((x, i) => (
                <div
                  key={i}
                  style={{
                    backgroundImage: 'url(' + img(5) + ')',
                    backgroundPosition: x + '% ' + [52, 71, 8][i] + '%',
                  }}
                />
              ))}
            </div>
          )}
          <div className="row">
            <Btn act={() => go(11)}>Buku impian</Btn>
            <Btn act={nav}>Semua misi</Btn>
            {p.sent && <Btn act={() => go(12)}>Festival</Btn>}
          </div>
        </Panel>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </main>
  )
}
createRoot(document.getElementById('app')).render(<App />)
