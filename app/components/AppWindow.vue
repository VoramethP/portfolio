<script setup lang="ts">
// หน้าต่างแอปจำลอง (ตัวอย่างระบบคำร้องบน Nuxel) เอียงตามเมาส์ในส่วน hero
const win = ref<HTMLElement | null>(null)

onMounted(() => {
  const hero = win.value?.closest('.hero') as HTMLElement | null
  const el = win.value
  if (!hero || !el) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer:fine)').matches) return
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / r.width
    const dy = (e.clientY - (r.top + r.height / 2)) / r.height
    el.style.transform = `rotateY(${dx * 10 - 6}deg) rotateX(${3 - dy * 10}deg)`
  }
  const leave = () => { el.style.transform = '' }
  hero.addEventListener('pointermove', move)
  hero.addEventListener('pointerleave', leave)
  onBeforeUnmount(() => {
    hero.removeEventListener('pointermove', move)
    hero.removeEventListener('pointerleave', leave)
  })
})
</script>

<template>
  <div class="scene">
    <div ref="win" class="app glass edge" aria-hidden="true">
      <div class="bar"><i /><i /><i /><span>app.nuxel / คำร้องขอใช้ห้อง</span></div>
      <div class="body">
        <div class="side">
          <div>แดชบอร์ด</div>
          <div class="on">คำร้อง</div>
          <div>ห้องและทรัพยากร</div>
          <div>รายงาน</div>
          <div>ผู้ใช้และสิทธิ์</div>
          <div>ประวัติการแก้ไข</div>
        </div>
        <div class="main">
          <div class="ttl"><b>คำร้องใหม่</b><span class="chip">role: staff</span></div>
          <div class="fields">
            <div class="f"><small>หน่วยงาน</small>งานการเงิน</div>
            <div class="f"><small>วันที่ใช้</small>12 พ.ย. 2569</div>
            <div class="f typing full"><small>วัตถุประสงค์</small>ประชุมปิดงบไตรมาส 4</div>
          </div>
          <table>
            <tbody>
              <tr><th>เลขที่</th><th>ผู้ขอ</th><th>สถานะ</th></tr>
              <tr><td>RQ-0417</td><td>สมหญิง</td><td class="ok">อนุมัติแล้ว</td></tr>
              <tr><td>RQ-0418</td><td>อนันต์</td><td>รอหัวหน้า</td></tr>
              <tr><td>RQ-0419</td><td>วรเมธ</td><td>ร่าง</td></tr>
            </tbody>
          </table>
          <div class="pdf"><i />รายงานประจำเดือน.pdf <span class="bar2" /></div>
        </div>
      </div>
    </div>
  </div>
</template>
