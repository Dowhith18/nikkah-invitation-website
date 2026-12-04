import { db, guestbook } from '@/lib/db'
import { desc, ne } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const notes = await db.select({ id: guestbook.id, name: guestbook.name, dua: guestbook.dua }).from(guestbook).where(ne(guestbook.dua, '')).orderBy(desc(guestbook.createdAt)).limit(30)
    return NextResponse.json(notes, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return NextResponse.json({ error: 'The guestbook is temporarily unavailable.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    const name = typeof data.name === 'string' ? data.name.trim() : ''
    const dua = typeof data.dua === 'string' ? data.dua.trim() : ''
    const attendance = data.attendance
    const guestCount = Number(data.guestCount)
    if (!name || name.length > 80 || dua.length > 500 || !['yes', 'no'].includes(attendance) || !Number.isInteger(guestCount) || guestCount < 0 || guestCount > 20 || (attendance === 'yes' && guestCount < 1) || (attendance === 'no' && guestCount !== 0)) {
      return NextResponse.json({ error: 'Please check your name, response and guest count.' }, { status: 400 })
    }
    await db.insert(guestbook).values({ name, dua, attendance, guestCount })
    return NextResponse.json({ success: true }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'We could not save your response. Please try again.' }, { status: 503 })
  }
}
