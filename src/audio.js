import { Howl, Howler } from 'howler'
import dialog from './dialog.json'
import fx from './efek.json'
export { dialog, fx }
export const tunes = [
  'beranda',
  'kota',
  'lukis',
  'dapur',
  'taman',
  'kebun',
  'radio',
  'surat',
  'wawancara',
  'bengkel',
  'buku',
  'festival',
]
export const voice = (id) => dialog[id]?.teks || ''
const cache = new Map(),
  bgm = new Map()
let song,
  now,
  speaking,
  serial = 0,
  paused = false,
  started = false,
  mic = false
let levels = { musik: 0.38, suara: 1, efek: 0.6 }
try {
  Object.assign(levels, JSON.parse(localStorage.getItem('mpe-lagu') || '{}'))
} catch {}
function get(dir, k) {
  const key = dir + '/' + k
  const pool = dir === 'musik' ? bgm : cache
  if (!pool.has(key)) {
    const h = new Howl({
      src: ['public/audio/' + key + '.mp3'],
      html5: dir === 'musik' || location.protocol === 'file:',
      preload: true,
      loop: dir === 'musik',
      pool: 2,
      volume: dir === 'musik' ? musicVolume() : levels[dir],
      onplay() {
        if (dir === 'musik' && song === this) mix()
      },
      onloaderror() {
        if (dir === 'musik' && this !== song) return
        window.dispatchEvent(new CustomEvent('mpe-error', { detail: key }))
      },
      onplayerror() {
        this.once('unlock', () => {
          if (this === song || this === speaking) this.play()
        })
      },
    })
    pool.set(key, h)
  }
  return pool.get(key)
}
function musicVolume() {
  return mic ? 0 : levels.musik * (speaking ? 0.145 : 1)
}
function mix() {
  if (!song) return
  const v = musicVolume()
  if (song.state() !== 'loaded') {
    song.volume(v)
    return
  }
  if (Math.abs(v - song.volume()) > 0.001) song.fade(song.volume(), v, speaking ? 95 : 340)
}
function stop() {
  serial++
  if (speaking) {
    speaking.off('end')
    speaking.stop()
    speaking = null
  }
  mix()
}
function music(k) {
  if (!started || !k) return
  if (now === k && song) {
    if (song.state() === 'loaded' && !song.playing() && !paused) song.play()
    mix()
    return
  }
  let old = song,
    oldKey = 'musik/' + now
  now = k
  song = get('musik', k)
  if (old) {
    old.stop()
    old.unload()
    bgm.delete(oldKey)
  }
  if (!paused) song.play()
}
function effect(k, v = 1) {
  if (!started || paused || !levels.efek || mic) return
  const e = get('efek', k)
  if (e.playing()) e.stop()
  e.volume(levels.efek * v * (speaking ? 0.55 : 1))
  e.play()
}
function say(...raw) {
  stop()
  const q = raw.flat(),
    mine = serial
  function run() {
    if (mine !== serial) return
    let k = q.shift()
    if (k === undefined || !levels.suara || mic) {
      speaking = null
      mix()
      return
    }
    if (typeof k === 'number') {
      setTimeout(run, k)
      return
    }
    if (!dialog[k]) return run()
    const a = get('suara', k)
    speaking = a
    mix()
    a.volume(levels.suara)
    a.once('end', () => {
      if (mine === serial) setTimeout(run, 145)
    })
    a.play()
  }
  run()
}
function level(k, n) {
  levels[k] = n
  try {
    localStorage.setItem('mpe-lagu', JSON.stringify(levels))
  } catch {}
  if (k === 'musik') mix()
  if (k === 'suara') {
    if (speaking) speaking.volume(n)
    if (!n) stop()
  }
  if (k === 'efek') effect('ketuk')
}
function init() {
  started = true
  Howler.ctx?.resume?.().catch(() => {})
}
function recording(b) {
  mic = b
  if (b) stop()
  mix()
}
document.addEventListener('visibilitychange', () => {
  paused = document.hidden
  Howler.mute(paused)
  if (paused) {
    song?.pause()
    stop()
  } else if (song && !song.playing()) song.play()
})
export const sound = {
  init,
  levels,
  level,
  stop,
  say,
  effect,
  music,
  recording,
  get started() {
    return started
  },
  get current() {
    return now
  },
}
