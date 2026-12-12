import React, { useState, useEffect } from 'react'
import { Zone, Btn, Ar, box, Drawing, Panel, glitter, jobs, icons } from './common'
import { sound as S, voice } from './audio'
const pages = [
  'Impianku',
  'Inilah aku',
  'Yang aku sukai',
  'Cita-citaku',
  'Tebak impianku',
  'Aku di masa depan',
  'Langkah pertamaku',
  'Pesan untuk diriku',
]
const likes = ['Menggambar', 'Memasak', 'Memotret', 'Bercocok tanam']
const txt = (p) => (p.job === 4 ? p.free : voice('ingin-' + p.job + p.g))
const job = (p) => (p.job === 4 ? p.other : jobs[p.job])
export function Leaf({ n, p }) {
  return (
    <article className="leaf">
      <h3>
        {n}　{pages[n - 1]}
      </h3>
      {
        [
          <>
            <div className="giant">{p.sticker || '🌟'}</div>
            <b>Karya {p.name}</b>
          </>,
          <>
            <div className="giant">{p.g ? '👧🏻' : '👦🏻'}</div>
            <b>Namaku {p.name}.</b>
          </>,
          <>
            <p lang="ar" dir="rtl">
              {voice('suka-' + p.like)}
            </p>
            <p>Aku suka {likes[p.like].toLowerCase()}.</p>
          </>,
          <>
            <p lang="ar" dir="rtl">
              {txt(p)}
            </p>
            <p>Aku ingin menjadi {job(p)?.toLowerCase()}.</p>
            {p.writing && <img className="sketch" src={p.writing} />}
          </>,
          <>
            <div className="giant">{p.clue || icons[p.job] || '⭐'}</div>
            <b>Bisakah kamu menebaknya?</b>
          </>,
          <>
            {p.picture ? (
              <img className="sketch" src={p.picture} />
            ) : (
              <div className="giant">{icons[p.job] || '⭐'}</div>
            )}
            <p>{p.future}</p>
          </>,
          <>
            <p>Minggu ini aku akan {p.step || '…'}</p>
            <b>{p.day}</b>
          </>,
          <>
            <p>Untuk aku yang sudah besar,</p>
            <p>{p.note}</p>
            <b>Salam dari {p.name}</b>
          </>,
        ][n - 1]
      }
    </article>
  )
}
export function Book({ p, patch, mark, go }) {
  const [page, P] = useState(4),
    [mode, M] = useState(''),
    [mask, H] = useState(false),
    [mine, T] = useState(p.book || false)
  function turn(d) {
    S.effect('kertas')
    P((page + d + 8) % 8 || 8)
    H(false)
  }
  function open(n = page) {
    P(n)
    M('edit')
    S.effect('kertas')
    T(true)
  }
  const field = (k, label, max = 72) => (
    <label>
      {label}
      <input
        value={p[k] || ''}
        maxLength={max}
        dir={k === 'free' ? 'rtl' : 'auto'}
        onChange={(e) => patch({ [k]: e.target.value })}
      />
    </label>
  )
  return (
    <>
      {(mine || page !== 4) && (
        <div className="spread" style={box(17, 17, 66, 66)}>
          <Leaf p={p} n={page === 8 ? 1 : page + 1} />
          <Leaf p={p} n={page} />
        </div>
      )}
      {mask && (
        <div className="paper" style={box(50, 16, 34, 67)}>
          <span className="giant">?</span>
          <b>Apa cita-citaku?</b>
        </div>
      )}
      <Zone name="Halaman selanjutnya" p={[6, 40, 9, 17]} act={() => turn(1)} />
      <Zone name="Halaman sebelumnya" p={[85, 40, 9, 17]} act={() => turn(-1)} />
      {page === 4 && (
        <Zone
          p={[20, 72, 26, 9]}
          name="Tebak impianku"
          cls={mask || mine ? 'piece' : ''}
          act={() => {
            H(!mask)
            if (!mask) S.say('tebak')
            else if (p.job !== 4) S.say('ingin-' + p.job + p.g)
          }}
        >
          {mask ? 'Lihat jawaban' : mine ? 'Sembunyikan jawaban' : ''}
        </Zone>
      )}
      <Zone name="Tulis" p={[13, 88, 18, 11]} act={() => open(p.book ? page : 1)} />
      <Zone name="Stiker" p={[31, 88, 18, 11]} act={() => open(5)} />
      <Zone
        name="Baca"
        p={[49, 88, 17, 11]}
        act={() => {
          M('preview')
          T(true)
          S.say('cerita')
        }}
      />
      <Zone
        name="Simpan"
        p={[68, 88, 21, 11]}
        act={() => {
          if (!mine) open(1)
          else M('preview')
        }}
      />
      {mode === 'edit' && (
        <Panel title={page + '/8 • ' + pages[page - 1]} close={() => M('')} wide>
          <div className="row tabs">
            {pages.map((x, i) => (
              <Btn key={i} kind={page === i + 1 ? 'active' : ''} act={() => open(i + 1)}>
                {i + 1}
              </Btn>
            ))}
          </div>
          {page === 1 && (
            <>
              <p>Pilih hiasan sampul bukumu.</p>
              <div className="row">
                {['🌟', '💎', '🦋', '🌈', '🌻', '🌙'].map((v) => (
                  <Btn
                    key={v}
                    kind={p.sticker === v ? 'active' : ''}
                    act={() => {
                      patch({ sticker: v })
                      S.effect('bintang')
                    }}
                  >
                    {v}
                  </Btn>
                ))}
              </div>
              {field('name', 'Nama panggilan', 26)}
            </>
          )}
          {page === 2 && (
            <>
              <p>Pilih tokoh yang membacakan impianmu.</p>
              <div className="row">
                {['👦🏻 Rafi', '👧🏻 Salma'].map((v, g) => (
                  <Btn
                    key={g}
                    kind={g === p.g ? 'active' : ''}
                    act={() => {
                      patch({ g })
                      S.say(g ? 'halo' : 'sapa')
                    }}
                  >
                    {v}
                  </Btn>
                ))}
              </div>
            </>
          )}
          {page === 3 && (
            <>
              <p>Kegemaranmu boleh berbeda dari cita-citamu.</p>
              <div className="grid">
                {likes.map((v, i) => (
                  <Btn
                    key={i}
                    kind={p.like === i ? 'active' : ''}
                    act={() => {
                      patch({ like: i })
                      S.say('suka-' + i)
                    }}
                  >
                    {v}
                  </Btn>
                ))}
              </div>
              <Ar id={'suka-' + p.like} />
            </>
          )}
          {page === 4 && (
            <>
              <div className="row">
                {[...jobs, 'Lainnya'].map((v, i) => (
                  <Btn
                    key={i}
                    kind={p.job === i ? 'active' : ''}
                    act={() => {
                      patch({ job: i, clue: icons[i] || '', writing: '' })
                      if (i < 4) S.say('ingin-' + i + p.g)
                    }}
                  >
                    {v}
                  </Btn>
                ))}
              </div>
              {p.job < 4 ? (
                <Ar id={'ingin-' + p.job + p.g} />
              ) : (
                <>
                  {field('other', 'Cita-citaku')}
                  {field('free', 'Kalimat Arab dengan bantuan guru')}
                </>
              )}
              <p>Salin kalimatmu di sini.</p>
              <Drawing src={p.writing} key={p.job} save={(writing) => patch({ writing })} />
            </>
          )}
          {page === 5 && (
            <>
              <p>Pilih satu petunjuk untuk temanmu.</p>
              <div className="row">
                {[...icons, '🌻', '🍲', '🦋', '🥕'].map((c) => (
                  <Btn
                    key={c}
                    kind={p.clue === c ? 'active' : ''}
                    act={() => {
                      patch({ clue: c })
                      S.effect('bintang')
                    }}
                  >
                    {c}
                  </Btn>
                ))}
              </div>
              {field('clue', 'Atau tulis petunjuk sendiri', 32)}
            </>
          )}
          {page === 6 && (
            <>
              {field('future', 'Bayangkan dirimu saat bekerja. Apa yang kamu lakukan?')}
              <Drawing save={(picture) => patch({ picture })} src={p.picture} />
            </>
          )}
          {page === 7 && (
            <>
              {field('step', 'Minggu ini aku akan …')}
              {field('day', 'Kapan kamu akan mencobanya?', 36)}
            </>
          )}
          {page === 8 && field('note', 'Pesan untuk diriku saat sudah besar', 155)}
          <div className="row">
            <Btn act={() => open(page > 1 ? page - 1 : 8)}>Kembali</Btn>
            <Btn kind="active" act={() => (page === 8 ? M('preview') : open(page + 1))}>
              {page === 8 ? 'Lihat buku' : 'Lanjut'}
            </Btn>
          </div>
        </Panel>
      )}
      {mode === 'preview' && (
        <Panel title={'Buku ' + p.name} close={() => M('')} wide>
          <div className="grid bookgrid">
            {pages.map((v, i) => (
              <Leaf n={i + 1} key={i} p={p} />
            ))}
          </div>
          <div className="row">
            <Btn act={() => open(1)}>Edit</Btn>
            <Btn act={() => window.print()}>Cetak / PDF</Btn>
            <Btn
              kind="active"
              act={() => {
                patch({ book: true })
                mark(11)
                go(12)
              }}
            >
              Simpan & tampil
            </Btn>
          </div>
        </Panel>
      )}
    </>
  )
}
const questions = [
  ['ingin-30', [3, 0, 1], 3],
  ['ingin-21', [1, 2, 3], 2],
  ['ingin-20', [3, 2], 2],
  ['ingin-01', [0, 1], 0],
]
export function Festival({ p, patch, go, mark, tip }) {
  const [mode, M] = useState(''),
    [i, I] = useState(0),
    [answers, A] = useState([]),
    [listen, L] = useState(false)
  function send() {
    patch({ sent: true })
    mark(12)
    M('sent')
    S.say('terbang', 300, 'akhir')
    glitter(36)
  }
  useEffect(() => {
    if (mode !== 'sent') return
    const ids = [
      ['pesawat', 2370],
      ['menang', 3620],
      ['tepuk', 4900],
    ].map(([f, t]) => setTimeout(() => S.effect(f), t))
    return () => ids.forEach(clearTimeout)
  }, [mode])
  function quiz() {
    M('quiz')
    I(0)
    A([])
    L(false)
    S.say('mandiri')
  }
  return (
    <>
      <Zone p={[13, 85, 18, 13]} name="Lihat Buku" act={() => go(11)} />
      <Zone
        name="Kirim Impianku"
        p={[32, 83, 36, 15]}
        act={() => {
          if (!p.book) {
            tip('Simpan buku impianmu dahulu.')
            return go(11)
          }
          if (p.quiz) send()
          else quiz()
        }}
      />
      <Zone
        name="Sertifikat"
        p={[69, 85, 19, 13]}
        act={() => {
          if (!p.sent) {
            tip('Selesaikan buku dan kirim impianmu dulu.')
            return
          }
          M('cert')
        }}
      />
      {mode === 'quiz' && (
        <Panel title={'Aku bisa sendiri • ' + (i + 1) + '/6'} close={() => M('')} wide>
          {i < 4 ? (
            <>
              <p>{i < 2 ? 'Simak pesannya. Pilih satu gambar.' : 'Baca kalimatnya. Pilih satu profesi.'}</p>
              {i < 2 ? (
                <Btn
                  act={() => {
                    L(true)
                    S.say(questions[i][0], 4855, questions[i][0])
                  }}
                >
                  ▶ Putar pesan
                </Btn>
              ) : (
                <Ar id={questions[i][0]} click={false} />
              )}
              <div className="row">
                {questions[i][1].map((index) => (
                  <Btn
                    key={index}
                    disabled={i < 2 && !listen}
                    act={() => {
                      A([...answers, Number(index === questions[i][2])])
                      I(i + 1)
                      L(false)
                      S.stop()
                      if (i === 3) S.say('cerita')
                    }}
                  >
                    {i < 2 ? <span className="ico">{icons[index]}</span> : jobs[index]}
                  </Btn>
                ))}
              </div>
            </>
          ) : i === 4 ? (
            <>
              <p>Tanyakan cita-cita Rafi dalam bahasa Arab. Lalu ceritakan cita-citamu kepada guru.</p>
              <Btn
                act={() => {
                  I(5)
                  S.say('huruf')
                }}
              >
                Sudah bercerita
              </Btn>
            </>
          ) : (
            <>
              <p>Tulis satu kalimat bahasa Arab tentang cita-citamu.</p>
              <Drawing src={p.exam} save={(exam) => patch({ exam })} />
              <div className="row">
                {['Aku bisa sendiri', 'Aku ingin berlatih lagi'].map((v) => (
                  <Btn
                    key={v}
                    act={() => {
                      patch({ quiz: answers, reflection: v })
                      send()
                    }}
                  >
                    {v}
                  </Btn>
                ))}
              </div>
            </>
          )}
        </Panel>
      )}
      {mode === 'sent' && (
        <Panel title={'Selamat, ' + p.name + '!'} close={() => M('')}>
          <div className="flight">✈</div>
          <p>Pesawat emas membawa pesanmu. Apa langkah pertamamu minggu ini?</p>
          <p>{p.step}</p>
          <div className="row">
            <Btn act={quiz}>Latihan lagi</Btn>
            <Btn kind="active" act={() => M('cert')}>
              Sertifikat
            </Btn>
          </div>
        </Panel>
      )}
      {mode === 'cert' && (
        <Panel title="Sertifikat" close={() => M('')} wide>
          <article className="certificate">
            <div className="giant">🏆</div>
            <h3>Penjelajah Kota Impian</h3>
            <h2>{p.name}</h2>
            <p>Telah menulis buku impian dan menyelesaikan tantangan akhir Bahasa Arab kelas 3.</p>
            <strong>
              Misi Pesawat Emas · {new Date().toLocaleDateString('id-ID', { dateStyle: 'long' })}
            </strong>
          </article>
          <Btn act={() => window.print()}>Cetak / PDF</Btn>
        </Panel>
      )}
    </>
  )
}
export function Teacher({ close, p, patch }) {
  const a = p.quiz || [],
    v = [a[0] + a[1], a[2] + a[3], ...(p.grades || [null, null, null])]
  return (
    <Panel title="Catatan guru" close={close} wide>
      <p>
        {p.name} · {p.reflection || 'Belum mengerjakan evaluasi akhir'}
      </p>
      <p>Rubrik 0 perlu latihan, 1 berkembang, 2 mandiri.</p>
      {[
        'Menyimak',
        'Membaca',
        'Berbicara · bertanya dan menjawab',
        'Menulis · huruf dan sambungan',
        'Buku · kalimat, petunjuk, langkah',
      ].map((x, i) => (
        <div className="score" key={i}>
          {x}
          <b>
            {i < 2 ? (
              p.quiz ? (
                v[i] + '/2'
              ) : (
                '…'
              )
            ) : (
              <select
                aria-label={x}
                value={v[i] ?? ''}
                onChange={(e) => {
                  v[i] = e.target.value === '' ? null : +e.target.value
                  patch({ grades: v.slice(2) })
                }}
              >
                <option value="">Pilih</option>
                {[0, 1, 2].map((z) => (
                  <option key={z}>{z}</option>
                ))}
              </select>
            )}
          </b>
        </div>
      ))}
      {p.exam && <img className="sketch" src={p.exam} />}
      {v.every(Number.isFinite) && <h3>Nilai {10 * v.reduce((x, y) => x + y, 0)}/100</h3>}
      <p>Catatan wawancara</p>
      <p>{(p.notes || []).filter(Boolean).join(' · ') || 'Belum ada catatan'}</p>
    </Panel>
  )
}
