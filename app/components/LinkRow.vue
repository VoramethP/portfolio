<script setup lang="ts">
defineProps<{ links: { label?: string; href?: string; note?: string }[] }>()
</script>

<template>
  <div v-if="links?.length" class="caselinks">
    <template v-for="(l, i) in links" :key="i">
      <a v-if="l.href" :href="l.href" v-bind="extAttrs(l.href)">{{ l.label }}</a>
      <span v-else class="en">· {{ l.note }}</span>
    </template>
  </div>
</template>
