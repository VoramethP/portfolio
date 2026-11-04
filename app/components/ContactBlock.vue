<script setup lang="ts">
import type { SiteCollectionItem } from '@nuxt/content'

defineProps<{ contact: SiteCollectionItem['contact'] }>()

const copyLabel = ref('คัดลอก')
const emailEl = ref<HTMLElement | null>(null)

async function copy(email: string) {
  try {
    await navigator.clipboard.writeText(email)
    copyLabel.value = 'คัดลอกแล้ว'
  } catch {
    // เบราว์เซอร์ที่ไม่ให้เขียน clipboard: เลือกข้อความไว้ให้กด ⌘C/Ctrl+C เอง
    const r = document.createRange()
    if (emailEl.value) r.selectNodeContents(emailEl.value)
    const s = getSelection()
    s?.removeAllRanges()
    s?.addRange(r)
    copyLabel.value = 'เลือกแล้ว กด Ctrl+C'
  }
  setTimeout(() => { copyLabel.value = 'คัดลอก' }, 1800)
}
</script>

<template>
  <section id="contact" class="contact">
    <div class="wrap">
      <div class="glass edge reveal">
        <div>
          <div class="eyebrow">{{ contact.eyebrow }}</div>
          <h2>{{ contact.title }}</h2>
          <p>{{ contact.text }}</p>
          <div class="email">
            <code ref="emailEl">{{ contact.email }}</code>
            <button type="button" @click="copy(contact.email)">{{ copyLabel }}</button>
          </div>
        </div>
        <div class="clist">
          <a v-for="l in contact.links" :key="l.href" :href="l.href" target="_blank" rel="noopener"><b>{{ l.label }}</b><small>{{ l.small }}</small></a>
        </div>
      </div>
    </div>
  </section>
</template>
