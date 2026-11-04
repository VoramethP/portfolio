<template>
  <!-- สายงานการเงินผู้ป่วยนอก วาดเอง แทนภาพหน้าจอจริง (ข้อมูลผู้ป่วย) -->
  <svg class="flow" viewBox="0 0 520 300" role="img" aria-label="สายงานการเงินผู้ป่วยนอก 5 ขั้น">
    <path class="wire" d="M100 70 H200" /><path class="wire" d="M300 70 H420" />
    <path class="wire" d="M460 100 V130 H60 V160" />
    <path class="wire" d="M160 190 H200" /><path class="wire" d="M300 190 H380" />
    <path class="pulse" d="M100 70 H200 M300 70 H420 M460 100 V130 H60 V160 M160 190 H200 M300 190 H380" />

    <rect class="box hot" x="10" y="40" width="90" height="60" rx="8" />
    <text class="lbl" x="55" y="66" text-anchor="middle">แคชเชียร์</text>
    <text class="sm" x="55" y="84" text-anchor="middle">รับเงิน · ใบเสร็จ · คืนเงิน</text>
    <text class="role" x="55" y="30" text-anchor="middle">CASHIER</text>

    <rect class="box" x="200" y="40" width="100" height="60" rx="8" />
    <text class="lbl" x="250" y="66" text-anchor="middle">ปิดกะ</text>
    <text class="sm" x="250" y="84" text-anchor="middle">นำส่งเงิน</text>
    <text class="role" x="250" y="30" text-anchor="middle">SHIFT LEAD</text>

    <rect class="box" x="420" y="40" width="90" height="60" rx="8" />
    <text class="lbl" x="465" y="66" text-anchor="middle">เบิกจ่ายตรง</text>
    <text class="sm" x="465" y="84" text-anchor="middle">ตีกลับ · ส่งใหม่</text>
    <text class="role" x="465" y="30" text-anchor="middle">CLAIMS</text>

    <rect class="box" x="10" y="160" width="150" height="60" rx="8" />
    <text class="lbl" x="85" y="186" text-anchor="middle">ลงรหัส ICD-10</text>
    <text class="sm" x="85" y="204" text-anchor="middle">ตรวจสอบรหัสผู้ป่วยนอก</text>
    <text class="role" x="85" y="240" text-anchor="middle">CODER / AUDITOR</text>

    <rect class="box" x="200" y="160" width="100" height="60" rx="8" />
    <text class="lbl" x="250" y="186" text-anchor="middle">รายงานการเงิน</text>
    <text class="sm" x="250" y="204" text-anchor="middle">รายวัน · รายเดือน</text>
    <text class="role" x="250" y="240" text-anchor="middle">FINANCE</text>

    <rect class="box hot" x="380" y="150" width="130" height="80" rx="8" />
    <text class="lbl" x="445" y="180" text-anchor="middle">EDC agent</text>
    <text class="sm" x="445" y="198" text-anchor="middle">Node.js บน Windows</text>
    <text class="sm" x="445" y="212" text-anchor="middle">เบราว์เซอร์ ↔ เครื่องรูดบัตร</text>

    <text class="sm" x="260" y="280" text-anchor="middle">สิทธิ์การใช้งานแยกตามบทบาท · ทุกขั้นบันทึกประวัติ</text>
  </svg>
</template>
