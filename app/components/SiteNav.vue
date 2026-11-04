<script setup lang="ts">
defineProps<{ items: { href: string; label: string; hideMobile?: boolean }[] }>()

// สลับธีม: เก็บค่าที่เลือกไว้ในเครื่องผู้ดู (script ใน head อ่านค่านี้ก่อน render)
function current() {
  const t = document.documentElement.getAttribute('data-theme')
  if (t) return t
  return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}
function toggle() {
  const next = current() === 'dark' ? 'light' : 'dark'
  document.documentElement.setAttribute('data-theme', next)
  try { localStorage.setItem('pf-theme', next) } catch {}
}
</script>

<template>
  <nav>
    <div class="wrap">
      <div class="glass navbar">
        <a class="brand" href="#top"><i />vorameth</a>
        <div class="links">
          <a v-for="n in items" :key="n.href" :href="n.href" :class="{ 'hide-m': n.hideMobile }">{{ n.label }}</a>
          <button class="theme" type="button" aria-label="สลับโหมดสว่าง/มืด" @click="toggle">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" /></svg>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>
