# ADR-0001 — เว็บ static หน้าเดียว เนื้อหาเป็นไฟล์ใน content/ ไม่ใช้สแต็กกลางเต็มชุด

วันที่: 2026-11-04 · สถานะ: ใช้อยู่

## บริบท

สแต็กกลางของ framework (FDR-0001) คือ Nuxt 4 + Nuxt UI/Tailwind + Supabase Postgres + Drizzle + Zod + Vitest
โปรเจกต์นี้เป็นเว็บ portfolio หน้าเดียว ไม่มีผู้ใช้ ไม่มี session ไม่มีข้อมูลที่เปลี่ยนตอนรัน และคนแก้เนื้อหามีคนเดียวคือเจ้าของ
ความต้องการของเจ้าของคือ "แก้หรือเพิ่ม section เองได้" และหน้าตาต้องเป็น glass motion ตาม mock ที่อนุมัติแล้ว

## ตัดสินใจ

- ใช้ **Nuxt 4 + @nuxt/content** เท่านั้น prerender `/` เป็น static
- **ไม่ใช้** Supabase, Drizzle, auth, Vitest — ไม่มีฐานข้อมูลและ logic ให้เทสต์
- **ไม่ใช้** Nuxt UI / Tailwind — CSS ของ mock เขียนเสร็จแล้วด้วยโทเคนใน `:root` การยกไป Tailwind คือเขียนใหม่โดยไม่ได้อะไรเพิ่ม
  และหน้าไม่มีฟอร์ม/overlay ที่ต้องการ component library
- เนื้อหาเป็นไฟล์: `site.yml` (data collection) + `work/*.md` + `sections/*.md` (page collections) มี schema zod ใน `content.config.ts`
  เพื่อให้พิมพ์ผิดแล้ว build ฟ้อง ไม่ใช่หน้าเว็บพัง
- Nuxt Content ใช้ `sqliteConnector: 'native'` (node:sqlite) เพื่อตัด better-sqlite3

## ผลที่ตามมา

- เจ้าของแก้ `.md`/`.yml` บน GitHub แล้ว Vercel build ใหม่ ไม่ต้องมีหลังบ้าน
- ถ้าวันหน้าต้องมีฟอร์มติดต่อหรือระบบหลังบ้าน ให้เปิด ADR ใหม่แล้วเพิ่มสแต็กกลางกลับเข้ามา ไม่ใช่แปะ library ตัวที่สอง
- ไม่มีเทสต์อัตโนมัติ `npm run build` + `typecheck` คือด่านเดียว ต้องผ่านก่อน push
