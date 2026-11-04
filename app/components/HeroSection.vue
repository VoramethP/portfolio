<script setup lang="ts">
import type { SiteCollectionItem } from '@nuxt/content'

defineProps<{ site: SiteCollectionItem }>()
</script>

<template>
  <header id="top" class="hero">
    <div class="wrap">
      <div>
        <div class="eyebrow">{{ site.eyebrow }}</div>
        <h1>{{ site.name_th }}</h1>
        <div class="name-en">{{ site.name_en }}</div>
        <p class="lead">{{ site.lead }}</p>
        <p class="sub">{{ site.sub }}</p>
        <p v-if="site.sub_en" class="sub en sub-en">{{ site.sub_en }}</p>
        <div class="cta">
          <a v-for="b in site.buttons" :key="b.label" class="btn" :class="{ primary: b.primary }" :href="b.href" v-bind="extAttrs(b.href)">
            <svg v-if="b.icon === 'download'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3" /></svg>
            {{ b.label }}
          </a>
        </div>
        <div class="stats">
          <div v-for="s in site.stats" :key="s.label" class="glass"><b>{{ s.value }}</b><span>{{ s.label }}</span></div>
        </div>
      </div>
      <AppWindow />
    </div>
  </header>
</template>
