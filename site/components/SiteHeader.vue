<script setup lang="ts">
import { site, navLinks, goHome } from '~/data/site'

const isScrolled = ref(false)
const activeId = ref('')
const onScroll = () => { isScrolled.value = window.scrollY > 20 }

let observer: IntersectionObserver | null = null
const visible = new Set<string>()
const sectionIds = navLinks.map((l) => l.id)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  // A thin band just below the header decides which section is "current".
  // Sections without a nav entry (booking, comparison, reviews) clear the highlight.
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target.id)
        else visible.delete(e.target.id)
      }
      activeId.value = sectionIds.find((id) => visible.has(id)) ?? ''
    },
    { rootMargin: '-30% 0px -65% 0px' },
  )
  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (el) observer.observe(el)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})
</script>

<template>
  <header
    :class="['fixed top-0 w-full z-50 transition-shadow', isScrolled ? 'shadow-md' : 'shadow-sm shadow-[#80524c]/5']"
    style="background: rgba(255,248,245,0.9); backdrop-filter: blur(12px);"
  >
    <nav class="flex justify-between items-center max-w-[1200px] mx-auto px-5 md:px-6 h-20" aria-label="Hauptnavigation">
      <a href="/" aria-label="Vãn Nails – zur Startseite" @click="goHome" class="font-['EB_Garamond'] text-[32px] leading-[40px] font-medium text-[#80524c]">{{ site.name }}</a>
      <div class="hidden lg:flex gap-8 items-center">
        <a
          v-for="link in navLinks"
          :key="link.href"
          :href="link.href"
          :aria-current="activeId === link.id ? 'location' : undefined"
          @click="link.href === '/' ? goHome($event) : undefined"
          :class="[
            'nav-link relative py-1 text-[16px] leading-[24px] transition-colors duration-200',
            activeId === link.id ? 'is-active text-[#80524c]' : 'text-[#514442] hover:text-[#80524c]',
          ]"
        >{{ link.label }}</a>
      </div>
      <WhatsAppLink class="btn-primary">Termin per WhatsApp</WhatsAppLink>
    </nav>
  </header>
</template>
