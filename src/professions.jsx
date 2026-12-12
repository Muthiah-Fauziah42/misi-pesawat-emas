import React, { useState, useRef, useEffect } from 'react'
import { sound as S, voice } from './audio'
import { box, Zone, Btn, Ar, Panel, glitter, icons, jobs, codes, img } from './common'
const palettes = ['#ec3434', '#ff8c11', '#ffce04', '#4cba45', '#1d8fea', '#ac4cde']
const petals = [
  'M736 275 Q786 207 849 225 Q845 269 813 295 Q779 295 753 310 Q750 292 736 275Z',
  'M753 311 Q788 292 815 296 Q851 301 871 336 Q858 352 843 355 L797 340 L810 373 L783 376 Q765 364 749 356 Q756 337 753 311Z',
  'M749 357 C800 370 816 396 808 453 Q756 458 730 429 Q717 397 712 390 Q740 376 749 357Z',
  'M662 395 Q686 399 711 390 Q751 443 706 488 Q663 471 653 435 Q661 419 662 395Z',
  'M618 373 Q635 389 660 395 Q658 455 590 472 Q554 431 618 373Z',
  'M668 583 Q714 440 859 488 C828 520 836 585 723 569 Q691 562 668 583Z',
]
function Paint({ done, p, patch, tip }) {
  const [color, set] = useState(2),
    [hist, h] = useState([])
  const a = p.paint || {}
  function paint(i) {
    S.effect(color === -1 ? 'hapus' : 'kuas')
    h([...hist.slice(-20), a])
    let v = { ...a, [i]: palettes[color] || null }
    patch({ paint: v })
    if (Object.values(v).filter(Boolean).length === 6) {
      glitter()
      S.effect('bintang')
      tip('Lukisan selesai! Ketuk Lanjut.')
    }
  }
  return (
    <>
      <svg className="layer" viewBox="0 0 1366 768">
        {petals.map((d, i) => (
          <path
            key={i}
            className="petal"
            tabIndex="0"
            role="button"
            aria-label={'Warnai ' + (i === 5 ? 'daun' : 'kelopak ' + (i + 1))}
            d={d}
            onKeyDown={(e) => {
              if (e.key === 'Enter') paint(i)
            }}
            onClick={() => paint(i)}
            fill={a[i] || 'transparent'}
          />
        ))}
      </svg>
      {palettes.map((c, i) => (
        <Zone
          key={c}
          name={['Merah', 'Jingga', 'Kuning', 'Hijau', 'Biru', 'Ungu'][i]}
          p={[30.3 + i * 6.7, 87, 6.6, 10.8]}
          cls={i === color && i !== 2 ? 'select' : ''}
          act={() => {
            set(i)
            S.effect('pilih')
          }}
        />
      ))}
      <Zone
        p={[13.3, 85, 7.5, 13]}
        name="Urungkan"
        act={() => {
          if (hist.length) {
            patch({ paint: hist.at(-1) })
            h(hist.slice(0, -1))
            S.effect('hapus')
          }
        }}
      />
      <Zone name="Penghapus" p={[21.1, 85, 7, 13]} cls={color === -1 ? 'select' : ''} act={() => set(-1)} />
      <Zone
        name="Lanjut"
        p={[74, 84, 22, 15]}
        act={() =>
          Object.values(a).filter(Boolean).length >= 6
            ? done()
            : tip('Ketuk semua kelopak putih dan daun. Pilih warna sesukamu!')
        }
      />
    </>
  )
}
function Cook({ done, tip }) {
  const [n, step] = useState(0),
    [stir, st] = useState(false),
    recipes = ['wortel', 'kentang', 'brokoli', 'aduk'],
    starts = useRef(null)
  function add(i) {
    if (i !== n) {
      S.say(recipes[n])
      tip(n === 3 ? 'Sekarang ketuk Aduk.' : 'Pilih ' + recipes[n] + ' dulu, ya.')
      return
    }
    S.effect('celup')
    S.say(320, recipes[i + 1])
    step(i + 1)
  }
  return (
    <>
      {n > 0 && (
        <div className="balloon" style={box(16, 12, 23.9, 14.5)}>
          {['', 'Masukkan kentang!', 'Tambahkan brokoli!', 'Yuk, kita aduk!'][n]}
        </div>
      )}
      {recipes.slice(0, 3).map((k, i) => (
        <Zone
          key={k}
          name={'Masukkan ' + k}
          cls={i === n && n > 0 ? 'select' : ''}
          p={[22 + i * 17.4, 75, 17, 22]}
          onPointerDown={(e) => {
            starts.current = i
            e.currentTarget.setPointerCapture(e.pointerId)
          }}
          onPointerUp={(e) => {
            let r = document.querySelector('.scene').getBoundingClientRect()
            if (e.clientY < r.top + r.height * 0.73 && starts.current === i) {
              add(i)
              starts.current = null
            }
          }}
          act={(e) => {
            if (starts.current !== null || e.detail === 0) add(i)
            starts.current = null
          }}
        >
          {i < n && <b className="tick">✓</b>}
        </Zone>
      ))}
      {n > 0 && (
        <div className="ingredient" key={n} style={box(47, 39, 7, 7)}>
          {['', '🥕', '🥔', '🥦'][n]}
        </div>
      )}
      <Zone
        name="Aduk"
        p={[74, 84, 22, 14]}
        act={() => {
          if (n < 3) {
            tip('Masukkan ' + recipes[n] + ' dulu!')
            S.say(recipes[n])
            return
          }
          if (stir) return
          st(true)
          S.effect('aduk')
          S.effect('didih', 0.58)
        }}
      />
      {stir && (
        <div
          style={box(45, 34, 10, 12)}
          className="stir"
          onAnimationEnd={() => {
            st(false)
            done()
          }}
        >
          🥄
        </div>
      )}
      <Zone
        name="Mulai memasak lagi"
        p={[5, 83, 9, 15]}
        act={() => {
          step(0)
          S.say('wortel')
        }}
      />
    </>
  )
}
const targets = [
  [49, 48],
  [71.4, 68],
  [70, 14.3],
]
function Photo({ done, tip }) {
  const [n, N] = useState(0),
    [z, Z] = useState(1),
    [pos, P] = useState(targets[0]),
    labels = ['kupu-kupu', 'bunga', 'burung'],
    hints = ['kamera', 'bunga', 'burung']
  const [x, y] = pos,
    scale = z * 100,
    size = 0.122
  const point = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    P([15 + ((e.clientX - r.left) * 68) / r.width, 9 + ((e.clientY - r.top) * 74) / r.height])
  }
  return (
    <>
      <div
        className="aim"
        style={box(15, 9, 68, 74)}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          point(e)
        }}
        onPointerMove={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) point(e)
        }}
      />
      {(z !== 1 || x !== 49 || y !== 48) && (
        <div
          className="viewfinder"
          style={{
            ...box(Math.min(66, x - 6.1), Math.max(5, Math.min(61, y - 10.85)), 12.2, 21.7),
            backgroundImage: 'url(' + img(5) + ')',
            backgroundSize: scale / size + '% ' + scale / 0.217 + '%',
            backgroundPosition: (x * z - 6.1) / (z - size) + '% ' + (y * z - 10.85) / (z - 0.217) + '%',
          }}
        />
      )}
      {n > 0 && (
        <div className="balloon" style={box(8.8, 12.1, 23.6, 16.5)}>
          Potret {labels[n]}!
        </div>
      )}
      {targets.map((q, i) => (
        <Zone
          name={'Bidik ' + labels[i]}
          key={i}
          p={[3.5 + i * 9.6, 84, 9.3, 14]}
          act={() => {
            P(q)
            S.effect('fokus')
          }}
        >
          {i < n && <b className="tick">✓</b>}
        </Zone>
      ))}
      <Zone name="Perkecil" p={[36, 88, 6, 10]} act={() => Z(Math.max(1, z - 0.25))} />
      <Zone name="Perbesar" p={[60, 88, 6, 10]} act={() => Z(Math.min(2.5, z + 0.25))} />
      <input
        aria-label="Zoom"
        className="zoom"
        style={{ ...box(42, 89, 18, 7), opacity: 0 }}
        type="range"
        min="1"
        max="2.5"
        step=".05"
        value={z}
        onChange={(e) => Z(+e.target.value)}
      />
      {z !== 1 && (
        <div className="zmeter" style={box(41.5, 90, 19.75, 3)}>
          <i style={{ left: ((z - 1) / 1.5) * 100 + '%' }} />
        </div>
      )}
      <Zone
        name="Potret"
        p={[73, 84, 24, 15]}
        act={() => {
          const [a, b] = targets[n]
          if (Math.abs(x - a) > 10 || Math.abs(y - b) > 12) {
            tip('Bidik ' + labels[n] + '. Ketuk gambarnya di kiri bawah.')
            S.say('fokus')
            return
          }
          S.effect('kamera')
          glitter(8)
          if (n === 2) done()
          else {
            N(n + 1)
            S.say(280, hints[n + 1])
            tip('Foto tersimpan! Kini bidik ' + labels[n + 1] + '.')
          }
        }}
      />
    </>
  )
}
function Farm({ done, tip }) {
  const [n, step] = useState(0),
    names = ['Tanam', 'Siram', 'Panen']
  function work(i) {
    if (i !== n) {
      S.say(names[n].toLowerCase())
      tip('Pilih ' + names[n] + ' dahulu.')
      return
    }
    S.effect(names[n].toLowerCase())
    glitter(7)
    if (n === 2) done()
    else {
      step(n + 1)
      S.say(365, names[n + 1].toLowerCase())
      if (n === 1) S.effect('tumbuh', 0.58)
    }
  }
  return (
    <>
      {n !== 1 && (
        <div className="balloon" style={box(6, 12, 24, 12)}>
          {n === 0 ? 'Yuk, tanam benih!' : 'Waktunya panen!'}
        </div>
      )}
      {n === 2 &&
        [0, 1, 2].map((i) => (
          <div key={i} className="carrot" style={box(32 + 10 * i, 57, 7, 12)}>
            🥕
          </div>
        ))}
      {names.map((k, i) => (
        <Zone
          key={k}
          cls={n === i && n !== 1 ? 'select' : ''}
          name={k}
          p={[10 + i * 18, 81, 17.7, 16]}
          act={() => work(i)}
        >
          {i < n && <b className="tick">✓</b>}
        </Zone>
      ))}
      <Zone name="Rawat wortel" p={[27, 35, 36, 42]} act={() => work(n)} />
      <Zone name="Lanjut" p={[72, 82, 24, 16]} act={() => work(n)} />
    </>
  )
}
export function Job(props) {
  const { scene, go, mark, p } = props,
    idx = scene - 3,
    c = codes[idx],
    [result, set] = useState(false)
  function done() {
    if (result) return
    set(true)
    mark(scene)
    S.effect('tepat', 0.63)
    S.say(['lukis-ok', 'masak-ok', 'foto-ok', 'kebun-ok'][idx], 330, 'kata-' + c, 550, 'ingin-' + c)
    glitter()
  }
  let Play = [Paint, Cook, Photo, Farm][idx]
  return (
    <>
      <Play {...props} done={done} />
      <Zone
        name="Dengarkan"
        p={[74, 53, 21, 13]}
        act={() => S.say('kata-' + c, 450, 'suka-' + idx, 490, 'ingin-' + c)}
      />
      <Zone
        name="Ulangi petunjuk"
        p={[3, 16, 16, 58]}
        act={() => S.say(['lukis', 'wortel', 'kamera', 'tanam'][idx])}
      />
      {result && (
        <Panel title={icons[idx] + ' Lencana ' + jobs[idx]} close={() => go(2)}>
          <p>Tirukan bersama {['Salma', 'Rafi', 'Mira', 'Ali'][idx]}.</p>
          <div className="stack">
            <Ar id={'kata-' + c} />
            <Ar id={'suka-' + idx} />
            <Ar id={'ingin-' + c} />
          </div>
          <p>Aku ingin menjadi {jobs[idx].toLowerCase()}.</p>
          <div className="row">
            <Btn
              act={() => {
                set(false)
                S.stop()
              }}
            >
              Main lagi
            </Btn>
            <Btn kind="active" act={() => go([3, 4, 5, 6].every((i) => i === scene || p.done[i]) ? 7 : 2)}>
              {[3, 4, 5, 6].every((i) => i === scene || p.done[i]) ? 'Misi menyimak' : 'Ke peta'}
            </Btn>
          </div>
        </Panel>
      )}
    </>
  )
}
