# portfolio — CLAUDE.md

## ลำดับการอ่านเมื่อเปิดแชตใหม่

| ลำดับ | ไฟล์ | อ่านเพื่อ |
|---|---|---|
| 1 | `HANDOFF.md` (ถ้ามี) | งานที่ค้างอยู่ตอนส่งมอบ |
| 2 | `HOTCACHE.md` | สถานะปัจจุบัน กฎเหล็ก กับดักที่เคยเจอ |
| 3 | `docs/WORKLOG.md` | ทำไมถึงตัดสินใจแบบนี้ (ค้นเมื่อสงสัย) |

ระบบความจำ 4 ชั้น: `HANDOFF.md` = ไม้ที่ส่งต่อ (เขียนทับทั้งไฟล์) · `HOTCACHE.md` = ความจำระยะสั้น (≤ 500 คำ) ·
`docs/WORKLOG.md` = ความจำระยะยาว (ต่อท้ายอย่างเดียว) · `CONTEXT.md` = พจนานุกรม (ยังไม่มี — ยังไม่มีคำที่ต้องนิยาม)

## โปรเจกต์นี้คืออะไร

เว็บ portfolio **หน้าเดียว** ของเจ้าของ repo ใช้สมัครงานและแนบใน LinkedIn/Fastwork/GitHub
เนื้อหาทั้งหมดอยู่ใน `content/` (Nuxt Content) เพื่อให้เจ้าของแก้เองบน GitHub ได้โดยไม่แตะโค้ด
ลุค glass + motion และโทนสีเดียวกับโปรไฟล์ GitHub (navy `#0b0f21` / green `#3bce69`) · ต้นแบบ: `build/draft/portfolio/mock.html` ในโฟลเดอร์ Application Docs

## คำสั่งที่ใช้บ่อย

```bash
npm run dev          # dev server
npm run build        # ต้องผ่านก่อน push
npm run typecheck
vercel --prod        # deploy (โปรเจกต์ Vercel: portfolio)
```

## กฎเหล็ก

1. **ข้อความสาธารณะ** ([ADR-0002](docs/adr/ADR-0002-public-text-rules.md)): ห้ามมีชื่อนายจ้าง ชื่อโรงพยาบาล ชื่อแพลตฟอร์มภายในของนายจ้าง
   ตัวเลขสัญญา สถานะ go-live ภาพหน้าจอระบบโรงพยาบาล/ระบบนายจ้าง และเบอร์โทร — ตรวจ `content/` และ `public/` ก่อน commit ทุกครั้ง
2. **เนื้อหาอยู่ใน `content/` เท่านั้น** ([ADR-0001](docs/adr/ADR-0001-static-site-content-in-files.md)): ห้ามฝังข้อความเนื้อหาใน `.vue`
   (ยกเว้น UI label เช่น "คัดลอก") เพราะเจ้าของต้องแก้ได้โดยไม่แตะโค้ด

## โครงสร้าง

```
content/site.yml          เนื้อหาหน้าแรกทั้งหมด + ลำดับ section
content/work/*.md         case study 1 ไฟล์ = 1 ชิ้น
content/sections/*.md     section ที่เพิ่มเองได้ (draft: true = ซ่อน)
content.config.ts         schema (zod) ของ 3 collection
app/pages/index.vue       ประกอบหน้าจาก site.order
app/components/           SiteNav HeroSection AppWindow CaseStudy FlowDiagram ContactBlock SectionHead StackPills LinkRow
app/assets/css/main.css   โทเคนสี glass motion (ธีมมืด/สว่าง)
public/img/ public/resume.pdf
```

## ธรรมเนียม

- ออกนอกสแต็กกลางของ framework (ไม่มี Supabase/Drizzle/Nuxt UI/Tailwind) ตาม ADR-0001 — จะเพิ่มกลับต้องเปิด ADR ใหม่
- สีใช้โทเคนใน `:root` เท่านั้น ห้าม hex ในคอมโพเนนต์ · ทุก motion ต้องปิดได้ด้วย `prefers-reduced-motion`
- commit message ภาษาอังกฤษสั้น ๆ แบบ conventional (`feat:` `content:` `fix:`)

## ความปลอดภัย

ไม่มี env ไม่มี secret ไม่มี backend · repo เป็น public · รูปทุกรูปใน `public/img` ต้องเป็นของเจ้าของเองหรือเบลอข้อมูลคนอื่นแล้ว

## Skill ที่เกี่ยวข้อง

`stack-setup` (ที่มาของสแต็ก) · `repo-hygiene` (ก่อน push) · `ui-decision` (เมื่อแก้หน้าจอ) · `handoff` (ก่อนจบเซสชันยาว)
