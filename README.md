# Portfolio — vorameth

เว็บ portfolio หน้าเดียวของ วรเมธ ปทุมสูติ · Nuxt 4 + Nuxt Content · deploy บน Vercel

## แก้เนื้อหาเอง (ไม่ต้องแตะโค้ด)

เนื้อหาทั้งหมดอยู่ในโฟลเดอร์ `content/` แก้บน GitHub (กดดินสอที่ไฟล์ → แก้ → Commit) แล้ว Vercel ขึ้นให้เองใน ~1 นาที

| อยากแก้อะไร | ไฟล์ |
|---|---|
| ชื่อ ประโยคเปิด ปุ่ม ตัวเลข 3 ช่อง เมนู | `content/site.yml` (ส่วนบน) |
| ลำดับหรือซ่อน section | `content/site.yml` → `order` |
| การ์ดโปรเจกต์เล็ก · วิธีทำงาน · ทักษะ · ประวัติ · ติดต่อ | `content/site.yml` (ส่วนที่ชื่อเดียวกัน) |
| case study ใหญ่ (เพิ่ม/แก้/ลบ) | `content/work/NN-ชื่อ.md` — 1 ไฟล์ = 1 ชิ้น เรียงตามเลขหน้าไฟล์ |
| เพิ่ม section ใหม่ทั้งอัน | วางไฟล์ `content/sections/NN-ชื่อ.md` (ดูตัวอย่าง `01-writing.md` แล้วเปลี่ยน `draft: false`) |
| รูป | ใส่ใน `public/img/` แล้วอ้างเป็น `/img/ชื่อไฟล์` |
| เรซูเม่ | แทนที่ `public/resume.pdf` (ฉบับไม่มีเบอร์โทร) |

โครง case study (`content/work/*.md`):

```md
---
title: ชื่อผลงาน
tag: งานประจำ            # ป้ายสีเขียวหน้า meta
when: 2026 · ที่ไหน
problem: โจทย์ 1–2 ประโยค
stack: [Nuxt 4, PostgreSQL]
links:
  - { label: GitHub, href: https://github.com/... }
  - { note: repo เป็น private }     # ข้อความเฉย ๆ ไม่ใช่ลิงก์
visual:
  type: image                      # image หรือ flow (แผนภาพสายงาน OPD)
  src: /img/xxx.webp
  alt: คำอธิบายรูป
  caption: คำบรรยายใต้รูป
---

- สิ่งที่ทำ ข้อ 1
- สิ่งที่ทำ ข้อ 2

ย่อหน้า "ทำอย่างไร" (ไม่บังคับ)
```

## กติกาข้อความสาธารณะ

เว็บนี้ใครก็เปิดได้ จึงไม่มี: ชื่อบริษัทนายจ้าง · ชื่อโรงพยาบาล (ใช้ "โรงพยาบาลเด็กระดับชาติแห่งหนึ่งในกรุงเทพฯ") ·
ชื่อแพลตฟอร์มภายในของบริษัท · ตัวเลขสัญญา · สถานะการเปิดใช้งานจริงของระบบ · ภาพหน้าจอระบบโรงพยาบาล/ระบบบริษัท · เบอร์โทร
(รายละเอียดใน `docs/adr/ADR-0002-public-text-rules.md`)

## พัฒนา

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run typecheck
```

Node ≥ 22.19 · ใช้ `node:sqlite` ของ Nuxt Content (ไม่ต้องลง better-sqlite3)
