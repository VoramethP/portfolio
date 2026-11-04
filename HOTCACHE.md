# HOTCACHE — portfolio

**สถานะ (4 Nov 2026):** LIVE ที่ https://vorameth.vercel.app · repo github.com/VoramethP/portfolio (public) ต่อกับ Vercel แล้ว
push ขึ้น main = deploy เอง · retention 1w/1d/1d/1m

**งานถัดไป:** ใส่ลิงก์ vorameth.vercel.app ใน bio GitHub, LinkedIn, Fastwork, เรซูเม่ · ตัดสินใจซื้อโดเมนหรือไม่

**ค้างจากเจ้าของ:** รูปหน้า builder ของ Nuxel (แทนภาพประกอบ) · รูป Medimove จริง (แทนใบประกาศ) ·
ตัวเลข "2,400+ contributions" เป็นค่า ณ 4 Nov 2026 ต้องอัปเดตเองเป็นระยะ

**กฎเหล็ก:** ดู CLAUDE.md ข้อ 1–2 (ข้อความสาธารณะ · เนื้อหาอยู่ใน content/)

**กับดักที่เคยเจอ:**
- `npm create nuxt` ด้วย `--modules content` เพิ่มโมดูลใน nuxt.config แต่ไม่เพิ่มใน package.json → `postinstall: nuxt prepare` พัง ต้องใส่ `@nuxt/content` เอง
- Nuxt Content ใช้ `experimental.sqliteConnector: 'native'` (node:sqlite) จะได้ไม่ต้อง compile better-sqlite3 บน Node 26 / Vercel
- frontmatter key `meta` เป็นชื่อสงวนของ Nuxt Content (render เป็น [object Object]) → ใช้ `when`
- Chrome headless บังคับความกว้างขั้นต่ำ ~500px เช็กมือถือต้องใส่หน้าใน iframe กว้าง 390px
