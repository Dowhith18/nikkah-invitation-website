'use client'

import useSWR from 'swr'

type Note = { id: number; name: string; dua: string }
const fetcher = async (url: string) => { const res = await fetch(url); if (!res.ok) throw new Error('Could not load blessings'); return res.json() as Promise<Note[]> }

export function Guestbook() {
  const { data, error } = useSWR('/api/guestbook', fetcher)
  return <section className="guest-section" id="guestbook"><div className="section-inner blessings-wall"><span className="kicker">WORDS TO TREASURE</span><h2>Wall of Blessings</h2><p className="section-copy">Your presence and prayers mean the world to us.</p><div className="notes">{error ? <p>We couldn&apos;t load blessings right now.</p> : !data ? <p>Loading blessings...</p> : data.length === 0 ? <p>With love and gratitude for your prayers.</p> : data.map(note => <blockquote key={note.id}><span>“</span><p>{note.dua}</p><cite>— {note.name}</cite></blockquote>)}</div></div></section>
}
