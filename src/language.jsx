import React, { useState, useEffect, useRef } from 'react'
import { box, Zone, Btn, Panel, Ar, icons, codes, glitter, Drawing, img } from './common'
import { sound as S, voice } from './audio'
export const ask = ['ingin-10', 'ingin-01', 'ingin-31'],
  options = [
    [3, 2, 1],
    [0, 3, 2],
    [1, 3, 0],
  ]
export function Listen({ go, mark, tip }) {
  const [q, Q] = useState(0),
    [ready, R] = useState(false),
    [answer, A] = useState(false),
    [miss, setMiss] = useState(0)
  function hear() {
    R(true)
    S.effect('radio')
    S.say(410, ask[q], 4855, ask[q])
    tip('Pesan berbunyi dua kali. Pilih satu gambar.')
  }
  function select(i) {
    if (!ready) {
      tip('Tekan Putar pesan dulu, ya!')
      return
    }
    if (i !== [2, 0, 1][q]) {
      S.effect('coba')
      setMiss(miss + 1)
      S.say('ulang', 210, ask[q])
      tip('Coba dengar kata terakhir.')
      return
    }
    S.effect('tepat')
    S.say('benar', ask[q])
    A(true)
    if (q === 2) mark(7)
    glitter()
  }
  return (
    <>
      <Zone p={[27, 20, 39, 45]} name="Radio" act={hear} />
      <Zone p={[66, 34, 31, 14]} name="Putar pesan" act={hear} />
      <Zone p={[68, 49, 25, 12]} name="Ulangi" act={hear} />
      {q > 0 && (
        <div style={box(72, 21, 20, 12)} className="balloon">
          Pesan {q + 1}/3
        </div>
      )}
      {options[q].map((j, i) => (
        <Zone
          p={[8.9 + 27.5 * i, 66.9, 27.2, 30]}
          key={i}
          name={'Jawaban ' + 'ABC'[i]}
          act={() => select(i)}
          cls={q ? 'replace' : ''}
          style={{ filter: miss >= 2 && i === [0, 1, 2][q] ? 'grayscale(1) brightness(.72)' : 'none' }}
        >
          {q > 0 && (
            <>
              <b>{'ABC'[i]}</b>
              <span
                className="option-art"
                style={{
                  backgroundImage: 'url(' + img(8) + ')',
                  backgroundPosition: (([0.592, 0.239, 0.77, 0.413][j] - 0.055) / 0.89) * 100 + '% 92.7%',
                }}
              />
            </>
          )}
        </Zone>
      ))}
      {answer && (
        <Panel title="Tepat sekali!" close={() => go(2)}>
          <Ar id={ask[q]} />
          <p>{icons[options[q][[2, 0, 1][q]]]} Coba peragakan pekerjaannya.</p>
          <Btn
            kind="active"
            act={() => {
              if (q === 2) go(8)
              else {
                Q(q + 1)
                A(false)
                R(false)
                S.stop()
                setMiss(0)
              }
            }}
          >
            {q < 2 ? 'Pesan berikutnya' : 'Buka surat'}
          </Btn>
        </Panel>
      )}
    </>
  )
}
export function Letter({ go, mark, tip }) {
  const [q, Q] = useState(0),
    [answer, A] = useState(false),
    [hint, H] = useState(false)
  const k = q ? '30' : '21',
    name = q ? 'Ali' : 'Mira'
  return (
    <>
      {q > 0 && (
        <>
          <div className="balloon" style={box(2.5, 13, 23, 14)}>
            Apa cita-cita Ali?
          </div>
          <div className="paper" style={box(26.5, 12.2, 48, 53.5)}>
            <b>Surat Ali</b>
            <Ar id="nama-ali" click={false} />
            <Ar id="ingin-30" click={false} />
          </div>
        </>
      )}
      <Zone
        p={[26, 20, 49, 46]}
        name="Cari kata petunjuk"
        act={() => {
          H(true)
          S.effect('kertas')
        }}
      />
      {hint && (
        <button className="clue" style={box(28, 54, 44, 11)} onClick={() => S.say('akhir-' + k)}>
          <Ar id={'akhir-' + k} click={false} />
        </button>
      )}
      {[1, 3, 0, 2].map((v, i) => (
        <Zone
          key={i}
          name={'Gambar ' + 'ABCD'[i]}
          p={[15 + i * 17, 71, 16.7, 26.5]}
          act={() => {
            if (v === (q ? 3 : 2)) {
              S.effect('tepat')
              S.say('hebat', 'nama-' + name.toLowerCase(), 'ingin-' + k)
              A(true)
              glitter()
              if (q) mark(8)
            } else {
              S.effect('coba')
              S.say('lagi')
              tip('Temukan kata terakhir. Ketuk surat untuk petunjuk.')
            }
          }}
        />
      ))}
      {answer && (
        <Panel title={'Surat ' + name} close={() => go(2)}>
          <p>
            {q
              ? '🌱 Ali ingin menjadi petani. Bagaimana Ali dapat membantu Rafi memasak sup?'
              : '📷 Mira ingin menjadi fotografer.'}
          </p>
          <Ar id={'ingin-' + k} />
          <div className="row">
            <Btn
              kind="active"
              act={() => {
                if (q) go(9)
                else {
                  A(false)
                  Q(1)
                  H(false)
                  S.effect('kertas')
                  S.say('ali')
                }
              }}
            >
              {q ? 'Jadi wartawan' : 'Buka surat Ali'}
            </Btn>
          </div>
        </Panel>
      )}
    </>
  )
}
function Mic() {
  const ref = useRef(null),
    [active, start] = useState(false),
    [url, U] = useState(''),
    [msg, M] = useState('Rekaman bersifat opsional dan hanya diputar di perangkat ini.'),
    live = useRef(true),
    link = useRef('')
  function stop() {
    if (ref.current?.state === 'recording') ref.current.stop()
    ref.current?.stream?.getTracks().forEach((t) => t.stop())
    S.recording(false)
    start(false)
  }
  useEffect(
    () => () => {
      live.current = false
      stop()
      URL.revokeObjectURL(link.current)
    },
    [],
  )
  async function record() {
    if (active) {
      stop()
      return
    }
    try {
      S.recording(true)
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (!live.current) {
        stream.getTracks().forEach((t) => t.stop())
        S.recording(false)
        return
      }
      const recorder = new MediaRecorder(stream),
        bits = []
      ref.current = recorder
      recorder.ondataavailable = (e) => bits.push(e.data)
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        if (!live.current) return
        URL.revokeObjectURL(link.current)
        link.current = URL.createObjectURL(new Blob(bits, { type: recorder.mimeType }))
        U(link.current)
        M('Dengarkan kembali suaramu.')
      }
      start(true)
      recorder.start()
      setTimeout(() => {
        if (ref.current === recorder && recorder.state === 'recording') stop()
      }, 15000)
    } catch {
      stop()
      M('Mikrofon tidak tersedia. Ucapkan langsung kepada teman atau guru.')
    }
  }
  return (
    <>
      <small>{msg}</small>
      <div className="row">
        <Btn act={record}>{active ? '■ Berhenti' : '● Rekam 15 detik'}</Btn>
        {url && !active && (
          <audio
            controls
            src={url}
            onPlay={() => S.recording(true)}
            onPause={() => S.recording(false)}
            onEnded={() => S.recording(false)}
          />
        )}
      </div>
    </>
  )
}
export function Interview({ go, mark, p, patch }) {
  const [g, G] = useState(1),
    [mode, M] = useState(null),
    ans = g ? '01' : '10'
  function hear() {
    S.say('tanya-' + g, 1300, 'ingin-' + ans)
  }
  let notes = p.notes || ['', '', '', '']
  return (
    <>
      {!g && (
        <div className="paper" style={box(22, 12, 56, 38)}>
          <b>Tanya Rafi</b>
          <Ar id="tanya-0" />
          <p>Apa cita-citamu?</p>
        </div>
      )}
      <Zone name="Dengarkan" p={[38, 70, 24, 13]} act={hear} />
      <Zone name="Contoh pertanyaan" p={[25, 16, 48, 30]} act={() => S.say('tanya-' + g)} />
      <Zone
        name="Tukar peran"
        p={[10, 85, 24, 13]}
        act={() => {
          G(1 - g)
          S.say(g ? 'tukar' : 'tanya', 150, 'tanya-' + (1 - g))
        }}
      />
      <Zone
        name="Giliranmu"
        p={[33, 84, 32, 15]}
        act={() => {
          M('voice')
          S.say('tanya-' + g)
        }}
      />
      <Zone
        name="Catatan"
        p={[66, 85, 24, 13]}
        act={() => {
          M('notes')
          S.say('teman')
        }}
      />
      {mode === 'voice' && (
        <Panel title={'Tanya ' + (g ? 'Salma' : 'Rafi')} close={() => M(null)} wide>
          <div className="row">
            <Ar id={'tanya-' + g} />
            <Ar id={'ingin-' + ans} />
          </div>
          <p>
            Perhatikan bunyi akhir {g ? '“ki” untuk Salma' : '“ka” untuk Rafi'}. Sekarang ucapkan sendiri.
          </p>
          <Mic />
          <div className="row">
            <Btn
              act={() => {
                G(1 - g)
                S.say('tanya-' + (1 - g))
              }}
            >
              Tukar peran
            </Btn>
            <Btn
              kind="active"
              act={() => {
                M('notes')
                S.say('teman')
              }}
            >
              Wawancara teman
            </Btn>
          </div>
        </Panel>
      )}
      {mode === 'notes' && (
        <Panel title="Catatan wartawan" close={() => M(null)}>
          <p>Tanyakan cita-cita dua teman, lalu tukar peran.</p>
          {[0, 2].map((i) => (
            <div className="row" key={i}>
              {['Nama teman ' + (i / 2 + 1), 'Cita-cita'].map((label, j) => (
                <input
                  key={j}
                  aria-label={label}
                  placeholder={label}
                  maxLength={40}
                  value={notes[i + j]}
                  onChange={(e) => {
                    let b = [...notes]
                    b[i + j] = e.target.value
                    patch({ notes: b })
                  }}
                />
              ))}
            </div>
          ))}
          <Btn
            kind="active"
            act={() => {
              mark(9)
              go(10)
            }}
          >
            Simpan & lanjut
          </Btn>
        </Panel>
      )}
    </>
  )
}
const wordKeys = ['bagian-0', 'bagian-1', 'bagian-2', 'akhir-10']
export function Words({ go, mark, p, patch, tip }) {
  const [a, A] = useState([]),
    [draw, D] = useState(false),
    drag = useRef(null)
  function add(j) {
    if (a.includes(j)) return
    S.effect('kartu')
    S.say(wordKeys[j])
    A([...a, j])
  }
  function check() {
    if (a.join('') === '0123') {
      mark(10)
      go(13)
      glitter()
    } else {
      S.effect('coba')
      S.say('lagi', 'ingin-10')
      tip('Mulai dari kanan. Ketuk kotak untuk melepas kartu.')
    }
  }
  return (
    <>
      {[2, 3, 0, 1].map((j, i) => (
        <Zone
          key={j}
          name={'Kartu ' + voice(wordKeys[j])}
          p={[18.5 + i * 19.2, 61, 19, 22]}
          cls={a.includes(j) ? 'used' : ''}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            drag.current = e.clientY
          }}
          onPointerUp={(e) => {
            if (drag.current - e.clientY > 25) add(j)
          }}
          act={() => add(j)}
        />
      ))}
      {a.map((j, i) => (
        <Zone
          key={j}
          name="Lepas kartu"
          cls={'piece ' + (j === 3 ? 'gold' : '')}
          p={[76.4 - i * 16.15, 37.65, 15.1, 15.7]}
          act={() => {
            A(a.filter((k) => k !== j))
            S.effect('hapus')
          }}
        >
          <Ar id={wordKeys[j]} click={false} />
        </Zone>
      ))}
      <Zone
        name="Ulangi"
        p={[10, 85, 21, 13]}
        act={() => {
          A([])
          S.say('susun')
        }}
      />
      <Zone name="Dengarkan" p={[34, 85, 31, 14]} act={() => S.say('ingin-10')} />
      <Zone name="Periksa" p={[70, 85, 22, 14]} act={check} />
    </>
  )
}
export function Write({ go, p, patch }) {
  const [open, O] = useState(false)
  return (
    <>
      <Zone name="Ulangi" p={[10, 85, 21, 13]} act={() => go(10)} />
      <Zone name="Dengarkan" p={[34, 85, 31, 14]} act={() => S.say('ingin-10')} />
      <Zone
        name="Lanjut"
        p={[70, 85, 22, 14]}
        act={() => {
          O(true)
          S.say('tulis')
        }}
      />
      {open && (
        <Panel title="Telusuri tulisan Rafi" close={() => O(false)} wide>
          <p>Ikuti huruf dari kanan ke kiri dengan jari atau mouse.</p>
          <Drawing src={p.trace} example={voice('ingin-10')} save={(trace) => patch({ trace })} />
          <Btn kind="active" act={() => go(11)}>
            Buka buku impian
          </Btn>
        </Panel>
      )}
    </>
  )
}
