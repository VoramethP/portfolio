<script setup lang="ts">
defineProps<{ eyebrow: string; title: string; sub?: string }>()
</script>

<template>
  <div class="sec-head reveal">
    <div class="eyebrow">{{ eyebrow }}</div>
    <h2>{{ title }}</h2>
    <p v-if="sub" class="en">{{ sub }}</p>
  </div>
</template>
