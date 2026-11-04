import { defineCollection, defineContentConfig, z } from '@nuxt/content'

// ลิงก์ที่ใช้ซ้ำหลายที่: มี href = ลิงก์จริง · มีแต่ note = ข้อความเฉย ๆ เช่น "repo เป็น private"
const link = z.object({
  label: z.string().optional(),
  href: z.string().optional(),
  note: z.string().optional(),
})

export default defineContentConfig({
  collections: {
    // content/site.yml — ชื่อ hero ปุ่ม ตัวเลข ลำดับ section ทักษะ ประวัติ ติดต่อ
    site: defineCollection({
      type: 'data',
      source: 'site.yml',
      schema: z.object({
        name_th: z.string(),
        name_en: z.string(),
        eyebrow: z.string(),
        lead: z.string(),
        sub: z.string(),
        sub_en: z.string().optional(),
        buttons: z.array(z.object({ label: z.string(), href: z.string(), primary: z.boolean().optional(), icon: z.string().optional() })),
        stats: z.array(z.object({ value: z.string(), label: z.string() })),
        nav: z.array(z.object({ href: z.string(), label: z.string(), hideMobile: z.boolean().optional() })),
        order: z.array(z.string()),
        work: z.object({ eyebrow: z.string(), title: z.string(), sub: z.string().optional() }),
        projects: z.object({
          eyebrow: z.string(),
          title: z.string(),
          items: z.array(z.object({ name: z.string(), desc: z.string(), stack: z.array(z.string()), links: z.array(link) })),
        }),
        process: z.object({
          eyebrow: z.string(),
          title: z.string(),
          sub: z.string().optional(),
          steps: z.array(z.object({ title: z.string(), text: z.string() })),
        }),
        skills: z.object({
          eyebrow: z.string(),
          title: z.string(),
          groups: z.array(z.object({ name: z.string(), items: z.string() })),
        }),
        timeline: z.object({
          eyebrow: z.string(),
          title: z.string(),
          rows: z.array(z.object({ when: z.string(), what: z.string(), where: z.string(), text: z.string() })),
          awards: z.array(z.string()),
        }),
        contact: z.object({
          eyebrow: z.string(),
          title: z.string(),
          text: z.string(),
          email: z.string(),
          links: z.array(z.object({ label: z.string(), small: z.string(), href: z.string() })),
        }),
        footer: z.object({ left: z.string(), right: z.string() }),
      }),
    }),

    // content/work/*.md — 1 ไฟล์ = 1 case study  เรียงตามชื่อไฟล์ (01-, 02-, …)
    work: defineCollection({
      type: 'page',
      source: 'work/*.md',
      schema: z.object({
        tag: z.string(),
        when: z.string(),
        problem: z.string(),
        stack: z.array(z.string()),
        links: z.array(link).default([]),
        visual: z.object({
          type: z.enum(['flow', 'image']),
          src: z.string().optional(),
          alt: z.string().optional(),
          caption: z.string(),
        }),
      }),
    }),

    // content/sections/*.md — section ที่เพิ่มเองได้  วางไฟล์ใหม่ = ได้ section ใหม่  draft: true = ซ่อน
    sections: defineCollection({
      type: 'page',
      source: 'sections/*.md',
      schema: z.object({
        eyebrow: z.string(),
        draft: z.boolean().default(false),
        cards: z.array(z.object({ title: z.string(), text: z.string(), href: z.string().optional() })).default([]),
      }),
    }),
  },
})
