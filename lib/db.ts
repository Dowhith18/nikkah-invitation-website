import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { bigint, integer, pgTable, timestamp, varchar } from 'drizzle-orm/pg-core'

export const guestbook = pgTable('nikkah_guestbook', {
  id: bigint('id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
  name: varchar('name', { length: 80 }).notNull(),
  attendance: varchar('attendance', { length: 16 }).notNull(),
  guestCount: integer('guest_count').notNull(),
  dua: varchar('dua', { length: 500 }).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
const pool = new Pool({ connectionString: process.env.DATABASE_URL })
export const db = drizzle(pool)
