'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, CalendarDays, Copy, Download, MapPin, Music2, VolumeX } from 'lucide-react'
import { Guestbook } from './guestbook'

const address = 'Sri Jaisurya Mahal, Near Aavin Milk Society, Bhavani–Chithode Road, Bhavani, Tamil Nadu'
const maps = 'https://www.google.com/maps/search/?api=1&query=Sri+Jaisurya+Mahal+Near+Aavin+Milk+Society+Bhavani+Tamil+Nadu'
const calendar = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dowhith and Shemashbi//Nikkah//EN','BEGIN:VEVENT','UID:nikkah-20261220-dowhith-shemashbi@invitation','DTSTAMP:20261203T000000Z','DTSTART:20261220T040000Z','SUMMARY:Nikkah of Dowhith Ansari and Shemashbi','LOCATION:Sri Jaisurya Mahal\\, Bhavani\\, Tamil Nadu','DESCRIPTION:Nikkah at 9:30 AM IST. Wedding feast from 11:30 AM onwards.','END:VEVENT','END:VCALENDAR',''].join('\r\n'))

function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null)
  useEffect(() => { const update = () => setRemaining(Math.max(0, new Date('2026-12-20T09:30:00+05:30').getTime() - Date.now())); update(); const timer = window.setInterval(update, 1000); return () => clearInterval(timer) }, [])
  const seconds = Math.floor((remaining ?? 0) / 1000)
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
  return <div className="countdown" aria-label="Countdown to the Nikkah">{values.map((value, i) => <div key={i}><strong>{remaining === null ? '—' : String(value).padStart(2, '0')}</strong><span>{['DAYS','HOURS','MINS','SECS'][i]}</span></div>)}</div>
}
function Envelope({ onOpen, opening }: { onOpen: (sound: boolean) => void; opening: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let active = true
    video.muted = false
    video.play().catch(() => {
      if (!active) return
      video.muted = true
      setMuted(true)
      video.play().catch(() => { if (active) setFailed(true) })
    })
    return () => { active = false }
  }, [])
  function toggleSound() {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
    if (video.paused) video.play().catch(() => setFailed(true))
  }
  return <div className={`intro-overlay video-intro ${opening ? 'opening' : ''}`}><div className="intro-topline"><div className="intro-identity"><span className="intro-monogram">D <i>&amp;</i> S</span><span>THE NIKKAH</span></div></div><div className="intro-video-wrap"><div className="intro-heading"><span>AN INVITATION TO CELEBRATE</span><p>A beautiful beginning</p></div><div className="intro-video-frame"><video ref={videoRef} className="intro-video" src="/intro-video.mp4" playsInline onEnded={() => onOpen(!muted)} onError={() => setFailed(true)} aria-label="A video introduction to the Nikkah invitation" /></div>{failed ? <button className="intro-video-sound" onClick={() => onOpen(false)}>CONTINUE TO INVITATION</button> : <button className="intro-video-sound" onClick={toggleSound} aria-pressed={!muted}>{muted ? <VolumeX size={16}/> : <Music2 size={16}/>} {muted ? 'TURN SOUND ON' : 'MUTE SOUND'}</button>}</div><div className="intro-bottomline"><span>DOWHITH &amp; SHEMASHBI</span><span>20 DECEMBER 2026</span></div></div>
}
function InteractiveCard() {
  const [flipped, setFlipped] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const touch = useRef<number | null>(null)
  const days = Array.from({ length: 35 }, (_, i) => i < 2 || i > 32 ? null : i - 1)
  return <div className="card-stage" onPointerMove={e => { if (e.pointerType !== 'mouse') return; const rect = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientY - rect.top) / rect.height - .5) * -7, y: ((e.clientX - rect.left) / rect.width - .5) * 7 }) }} onPointerLeave={() => setTilt({ x: 0, y: 0 })} onTouchStart={e => { touch.current = e.touches[0].clientX }} onTouchEnd={e => { if (touch.current !== null && Math.abs(e.changedTouches[0].clientX - touch.current) > 45) setFlipped(v => !v); touch.current = null }}><div className="card-tilt" style={{ transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}><div className={`flip-card ${flipped ? 'flipped' : ''}`}><div className="card-face card-front"><div className="foil-arch"><div className="card-monogram">D <i>&amp;</i> S</div><p>OUR NIKKAH <span>•</span> 2026</p></div></div><div className="card-face card-back"><p className="card-verse">“And He has put love and mercy between your hearts.”</p><span className="card-citation">SURAH AR-RUM · 30:21</span><div className="card-divider"/><p className="card-details"><strong>Sri Jaisurya Mahal</strong><br/>Near Aavin Milk Society<br/>Bhavani, Tamil Nadu</p><p className="calendar-title">DECEMBER 2026</p><div className="mini-calendar">{['S','M','T','W','T','F','S'].map((d,i)=><span className="weekday" key={i}>{d}</span>)}{days.map((d,i)=><span key={i} className={d === 20 ? 'special-day' : ''}>{d}</span>)}</div></div></div></div><button className="flip-control" onClick={() => setFlipped(v => !v)}>{flipped ? 'VIEW THE FRONT' : 'TURN THE CARD'} <span>↻</span></button></div>
}
function downloadCard() {
  const image = new Image(); image.crossOrigin = 'anonymous'; image.src = '/floral-bloom.png'
  image.onload = () => { const canvas = document.createElement('canvas'); canvas.width = 1200; canvas.height = 1600; const ctx = canvas.getContext('2d'); if (!ctx) return; ctx.drawImage(image, image.width * .0225, image.height * .019, image.width * .955, image.height * .962, 0, 0, canvas.width, canvas.height); ctx.textAlign = 'center'; ctx.fillStyle = '#142c22'; ctx.font = 'italic 38px Georgia'; ctx.fillText('Together in love and faith', 600, 570); ctx.font = '66px Georgia'; ctx.fillText('Dowhith Ansari', 600, 700); ctx.font = 'italic 50px Georgia'; ctx.fillText('&', 600, 780); ctx.font = '66px Georgia'; ctx.fillText('Shemashbi', 600, 860); ctx.font = '30px Georgia'; ctx.fillText('SUNDAY, 20 DECEMBER 2026', 600, 1000); ctx.fillText('9:30 AM  ·  SRI JAISURYA MAHAL, BHAVANI', 600, 1060); const link = document.createElement('a'); link.download = 'dowhith-shemashbi-invitation.png'; link.href = canvas.toDataURL('image/png'); link.click() }
}
export function Invitation() {
  const [intro, setIntro] = useState(true)
  const [opening, setOpening] = useState(false)
  const [origin, setOrigin] = useState('')
  const [sound, setSound] = useState(false)
  const [copied, setCopied] = useState(false)
  const audio = useRef<HTMLAudioElement | null>(null)
  function stopSound() { audio.current?.pause(); setSound(false) }
  function startSound() {
    const player = audio.current
    if (!player) return
    player.play().then(() => setSound(true)).catch(() => setSound(false))
  }
  useEffect(() => { const player = audio.current; return () => { player?.pause() } }, [])
  useEffect(() => { setOrigin(window.location.origin) }, [])
  function open(withSound: boolean) { if (opening) return; if (withSound) startSound(); setOpening(true); window.setTimeout(() => setIntro(false), 700) }
  async function copyAddress() { try { await navigator.clipboard.writeText(address); setCopied(true); window.setTimeout(() => setCopied(false), 2500) } catch { setCopied(false) } }
  return <><div className="site-shell" aria-hidden={intro || undefined} inert={intro || undefined}><audio ref={audio} src="/nee-paartha-louder.mp3" loop preload="none" /><header className="site-header"><a href="#home" className="brand">D <i>&amp;</i> S<span>THE NIKKAH</span></a><nav aria-label="Main navigation"><a href="#story">OUR INVITATION</a><a href="#celebration">THE CELEBRATION</a><a href="#venue">THE VENUE</a><a className="nav-rsvp" href="#guestbook">BLESSINGS <ArrowUpRight size={13}/></a></nav></header><main id="home"><section className="hero" id="story"><div className="hero-letter"><div className="hero-inner"><p className="kicker"><span>✦</span> A CELEBRATION OF LOVE <span>✦</span></p><p className="bismillah" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p><p className="translation">In the name of Allah, the Most Gracious, the Most Merciful</p><div className="small-divider"/><p className="invite-line">JOYFULLY INVITE YOU TO THE NIKKAH OF</p><h1>Dowhith Ansari <em>&amp;</em><br/>Shemashbi</h1><p className="date-line">SUNDAY <span>•</span> 20 DECEMBER 2026 <span>•</span> BHAVANI</p><div className="countdown-header">COUNTING DOWN TO OUR BEAUTIFUL BEGINNING</div><Countdown/><div className="hero-actions"><a href={calendar} download="dowhith-shemashbi-nikkah.ics"><CalendarDays size={16}/> ADD TO CALENDAR</a><a href={`https://wa.me/?text=${encodeURIComponent('With love, we invite you to the Nikkah of Dowhith Ansari & Shemashbi on 20 December 2026. ')}${encodeURIComponent(origin)}`} target="_blank" rel="noopener noreferrer">SHARE ON WHATSAPP <ArrowUpRight size={15}/></a></div></div><a className="scroll-link" href="#celebration">SCROLL TO EXPLORE <ArrowDown size={14}/></a></div><div className="hero-visual"><div className="visual-top"><span>AN INVITATION TO CELEBRATE</span><span>20 / 12 / 2026</span></div><InteractiveCard/><div className="visual-bottom"><span>WITH LOVE &amp; DUAS</span><span>BHAVANI, TAMIL NADU</span></div></div></section><section className="quote-section"><span className="kicker">A BEAUTIFUL BEGINNING</span><h2>Two hearts, one journey,<br/><em>countless blessings.</em></h2><p>With grateful hearts, we invite you to be part of a day filled with faith, love, and the people who mean the most to us.</p><span className="quote-mark">✧</span></section><section className="celebration-section" id="celebration"><div className="section-inner celebration-grid"><div className="section-heading"><span className="kicker">THE DAY WE SAY QUBOOL HAI</span><h2>A day to<br/><em>remember.</em></h2><p className="section-copy">A gathering of hearts, a moment of prayer, and a celebration shared with those we hold dear.</p><button className="outline-button" onClick={downloadCard}><Download size={16}/> DOWNLOAD DIGITAL E-CARD</button></div><div className="timeline"><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-time">9:30 AM <span>IST</span></div><div><h3>Nikkah Ceremony</h3><p>A blessed beginning, surrounded by our loved ones.</p></div></div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-time">FOLLOWING</div><div><h3>Dua &amp; Blessings</h3><p>Join us in prayer for our journey together.</p></div></div><div className="timeline-item"><span className="timeline-dot"/><div className="timeline-time">11:30 AM <span>ONWARDS</span></div><div><h3>Wedding Feast</h3><p>Stay for a joyful Walima lunch with family and friends.</p></div></div></div></div></section><section className="venue-section" id="venue"><div className="section-inner venue-grid"><div className="map-card"><iframe title="Map of Sri Jaisurya Mahal in Bhavani" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=Sri%20Jaisurya%20Mahal%20Bhavani&t=&z=14&ie=UTF8&iwloc=&output=embed"/><div className="map-label"><MapPin size={17}/><div><strong>SRI JAISURYA MAHAL</strong><span>BHAVANI, TAMIL NADU</span></div></div></div><div className="venue-copy"><span className="kicker">THE PLACE TO BE</span><h2>Find your way<br/><em>to our day.</em></h2><h3>Sri Jaisurya Mahal</h3><p>Near Aavin Milk Society<br/>Bhavani–Chithode Road<br/>Bhavani, Tamil Nadu</p><div className="venue-actions"><a className="solid-button" href={maps} target="_blank" rel="noopener noreferrer">GET DIRECTIONS <ArrowUpRight size={16}/></a><button className="text-button" onClick={copyAddress}><Copy size={15}/> {copied ? 'COPIED' : 'COPY ADDRESS'}</button></div><p className="travel-tip"><strong>COMING FROM ERODE, SALEM OR KOKKARAYANPETTAI?</strong><br/>Follow directions to Bhavani and look for the Aavin Milk Society near the mahal. Please check your route before travelling.</p></div></div></section><Guestbook/><section className="closing"><span className="kicker">WITH LOVE &amp; GRATITUDE</span><h2>Your presence is<br/><em>our greatest joy.</em></h2><p>We look forward to celebrating this beautiful beginning with you and your family, Insha&apos;Allah.</p><div className="closing-sign">Dowhith <i>&amp;</i> Shemashbi</div></section></main><footer><span>D <i>&amp;</i> S</span><p>20 DECEMBER 2026 <b>•</b> BHAVANI</p><a href="#home">BACK TO TOP ↑</a></footer><button className="sound-toggle" onClick={() => sound ? stopSound() : startSound()} aria-label={sound ? 'Pause music' : 'Play music'} title={sound ? 'Pause music' : 'Play music'}>{sound ? <Music2 size={18}/> : <VolumeX size={18}/>}</button></div>{intro && <Envelope onOpen={open} opening={opening}/>}</>
}
