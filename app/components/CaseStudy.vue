<script setup lang="ts">
import type { WorkCollectionItem } from '@nuxt/content'

defineProps<{ doc: WorkCollectionItem; flip?: boolean; edge?: boolean }>()
</script>

<template>
  <article class="case reveal" :class="{ flip }">
    <div class="txt">
      <div class="tag"><b>{{ doc.tag }}</b>· {{ doc.when }}</div>
      <h3>{{ doc.title }}</h3>
      <p class="q">{{ doc.problem }}</p>
      <ContentRenderer :value="doc" class="body" />
      <StackPills :items="doc.stack" />
      <LinkRow :links="doc.links ?? []" />
    </div>
    <figure class="vis glass hover" :class="{ edge }">
      <FlowDiagram v-if="doc.visual.type === 'flow'" />
      <img v-else :src="doc.visual.src" :alt="doc.visual.alt" loading="lazy" width="1200" height="900">
      <figcaption>{{ doc.visual.caption }}</figcaption>
    </figure>
  </article>
</template>
