---
title: Nuxel — แพลตฟอร์ม low-code สำหรับระบบงานองค์กร
tag: โปรเจกต์ส่วนตัว
when: 2026 · ใช้รับงานบน Fastwork
problem: ระบบงานขององค์กร คณะ และมหาวิทยาลัย มีโครงเดิมซ้ำกันเสมอ ฟอร์ม ตาราง สิทธิ์ รายงาน แต่ทุกครั้งต้องเขียนใหม่ตั้งแต่ต้น
stack: [Nuxt 4, Vue 3, TypeScript, PostgreSQL, Drizzle, Nuxt UI, Vercel]
links:
  - { label: บริการบน Fastwork, href: https://fastwork.com/user/vorameth }
  - { note: repo เป็น private }
visual:
  type: image
  src: /img/nuxel.webp
  alt: "ภาพประกอบ Nuxel: ฟอร์ม ตาราง สิทธิ์ และรายงาน"
  caption: ภาพประกอบชุดเดียวกับบริการบน Fastwork
---

- สร้างฟอร์มและตารางข้อมูล ค้นหา กรอง เรียง
- โมดูล API และ SQL · รายงาน PDF พร้อมพิมพ์
- แอปที่เมนูแสดงตามสิทธิ์ของผู้ใช้แต่ละคน
- สิทธิ์รายฟอร์ม กำหนดตามบทบาทหรือรายบุคคล ตรวจที่ server ทุกครั้ง
- ประวัติการเข้าใช้งาน ประวัติการแก้ไข ถังขยะ · Google sign-in · 2FA สำหรับผู้สร้างระบบ
