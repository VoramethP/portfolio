<script setup lang="ts">
defineProps<{ items: string[] }>()
</script>

<template>
  <div v-if="items?.length" class="stack"><span v-for="s in items" :key="s">{{ s }}</span></div>
</template>
