# HOTCACHE — portfolio

**สถานะ (4 Nov 2026):** สร้างครั้งแรกจาก mock · `npm run build` ผ่าน · กำลัง deploy ขึ้น Vercel ครั้งแรก

**งานถัดไป:** หลัง deploy → ใส่ลิงก์เว็บใน bio GitHub, LinkedIn, Fastwork · ตัดสินใจซื้อโดเมนหรือไม่

**ค้างจากเจ้าของ:** รูปหน้า builder ของ Nuxel (แทนภาพประกอบ) · รูป Medimove จริง (แทนใบประกาศ) ·
ตัวเลข "2,400+ contributions" เป็นค่า ณ 4 Nov 2026 ต้องอัปเดตเองเป็นระยะ

**กฎเหล็ก:** ดู CLAUDE.md ข้อ 1–2 (ข้อความสาธารณะ · เนื้อหาอยู่ใน content/)

**กับดักที่เคยเจอ:**
- `npm create nuxt` ด้วย `--modules content` เพิ่มโมดูลใน nuxt.config แต่ไม่เพิ่มใน package.json → `postinstall: nuxt prepare` พัง ต้องใส่ `@nuxt/content` เอง
- Nuxt Content ใช้ `experimental.sqliteConnector: 'native'` (node:sqlite) จะได้ไม่ต้อง compile better-sqlite3 บน Node 26 / Vercel
- Chrome headless บังคับความกว้างขั้นต่ำ ~500px เช็กมือถือต้องใส่หน้าใน iframe กว้าง 390px
