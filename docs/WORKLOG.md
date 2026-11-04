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
