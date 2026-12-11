# WORKLOG — portfolio

## 2026-11-04 — เริ่มโปรเจกต์

- ตัดสินใจทำเว็บ portfolio หน้าเดียว หลังโปรไฟล์ GitHub (VoramethP/VoramethP) เสร็จ เหตุผล: งานที่ดีที่สุดอยู่ใน private repo
  ต้องเล่าเป็น case study · ตัวเว็บเองเป็นผลงาน Nuxt · ใช้เป็นลิงก์เดียวในเรซูเม่/LinkedIn/Fastwork
- ร่างข้อความและ mock HTML ก่อน (Application Docs/build/draft/portfolio/) ผู้ใช้ตรวจแล้ว 3 รอบ: แก้ชื่อไทยเป็น "ปทุมสูติ" ·
  ขอให้แก้/เพิ่ม section เองได้ · ขอลุค glass motion → อนุมัติ "ไปต่อได้"
- ตัดสินใจแทนผู้ใช้ตามตัวเลือกที่แนะนำ (ผู้ใช้ไม่ได้ตอบ 5 ข้อ): ใช้ `*.vercel.app` ก่อน · ช่องสถิติที่ 3 = "5 บทบาท" ·
  ภาพ Nuxel = ภาพประกอบชุด Fastwork · Medimove = ใบประกาศ · เรซูเม่ที่ดาวน์โหลดได้ = ฉบับตัดเบอร์โทร (สร้างจาก build/resume.html)
- สแต็ก: Nuxt 4.6.4 + @nuxt/content 3.16.2 เท่านั้น (ADR-0001) · CSS ยกจาก mock · เนื้อหาเป็น site.yml + work/*.md + sections/*.md
- section ตัวอย่าง `sections/01-writing.md` ตั้ง `draft: true` ไว้ เพื่อให้เห็นกลไกโดยไม่ขึ้นหน้าเว็บจริง
- Deploy ครั้งแรก: ผู้ใช้รัน `gh repo create` + `vercel deploy --prod` เอง (classifier ไม่ให้ Claude สร้าง public repo / deploy prod)
  Vercel ต่อ GitHub ให้อัตโนมัติตอนสร้างโปรเจกต์ · เพิ่มโดเมน `vorameth.vercel.app` ผ่าน API (`POST /v10/projects/portfolio/domains`) ·
  retention `PATCH /v1/projects/portfolio/deployment-expiration` = 1w/1d/1d/1m เหมือน nuxel-v1
- บั๊กที่เจอ: frontmatter `meta` ชนกับคอลัมน์ `meta` ของ Nuxt Content → เปลี่ยนเป็น `when`

## 2026-12-11 — เรซูเม่ฉบับสาธารณะ

- พบว่า `public/resume.pdf` ที่ขึ้นตั้งแต่ 4 Nov เป็นเรซูเม่ฉบับส่งตรงที่ตัดเบอร์โทรออกอย่างเดียว ยังมีชื่อนายจ้าง ชื่อโรงพยาบาล
  ตัวเลขจากสัญญา และสถานะการใช้งานจริงของระบบ — ผิด ADR-0002 ข้อ 1, 2, 4 · คำสั่ง grep ในวิธีตรวจอ่านข้อความใน PDF ไม่ได้ จึงผ่านมาตลอด
- แทนด้วยฉบับที่สร้างจาก `build/build_public_resume.py` (Application Docs): แทนชื่อตามกฎ ตัดตัวเลขสัญญาและสถานะ แล้วตรวจข้อความใน PDF
  ที่ได้ด้วย `pdftotext` ก่อนเขียนไฟล์ · เนื้อหาตรงกับเรซูเม่รอบ Dec 2026 (ผู้ใช้ sign-off 11 Dec)
- ADR-0002 วิธีตรวจ: เพิ่มบรรทัด `pdftotext public/resume.pdf` · ไฟล์เก่ายังอยู่ใน git history ของ repo (ยังไม่ได้ลบ)

## 2026-12-11 — ล้างเรซูเม่ฉบับเก่าออกจาก git history

- ผู้ใช้สั่งลบ: `git filter-repo --blob-callback` แทน blob ของ `public/resume.pdf` ฉบับเก่าด้วยฉบับสาธารณะในทุก commit แล้ว
  `push --force-with-lease` · commit ใหม่ `aae5a2e` · `2a8bbdd` · `b5f2dce` (เดิม `633261a` · `7b45513` · `aaee8f1`) · ในเครื่องไม่เหลือ blob เก่า
- GitHub ยังเปิด commit เดิมได้ถ้ารู้ SHA (ถูกแคชไว้) — ต้องให้เจ้าของ repo ขอ GitHub Support ล้าง · deployment เก่าบน Vercel หมดตาม retention
