// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/content'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  // หน้าเดียว สาธารณะ ไม่มี session → prerender เป็น static แล้วเสิร์ฟจาก CDN
  routeRules: {
    '/': { prerender: true },
  },

  // ใช้ sqlite ที่มากับ Node (node:sqlite) จะได้ไม่ต้อง compile better-sqlite3 ทั้งบนเครื่องและบน Vercel
  content: {
    experimental: { sqliteConnector: 'native' },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'th' },
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap',
        },
      ],
      // ตั้งธีมก่อน render เพื่อไม่ให้กะพริบ: ค่าที่ผู้ใช้เลือกไว้ > ค่าของเครื่อง
      script: [
        {
          innerHTML:
            "try{var t=localStorage.getItem('pf-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}",
          tagPosition: 'head',
        },
      ],
    },
  },
})
