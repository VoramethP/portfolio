// ลิงก์ออกนอกเว็บเปิดแท็บใหม่ ลิงก์ในหน้า (#work, /resume.pdf) เปิดที่เดิม
export function extAttrs(href?: string) {
  return href && /^https?:/.test(href) ? { target: '_blank', rel: 'noopener' } : {}
}
