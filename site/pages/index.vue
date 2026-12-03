<script setup lang="ts">
const title = 'Nagelstudio Hamburg – Maniküre & Gel Nägel | Vãn Nails'
const description = 'Vãn Nails in Hamburg-Eimsbüttel: Maniküre, Pediküre & Gel-Nägel. Pediküre mit French Gel ab 47 € inkl. Massage. Termin per WhatsApp, oft noch am selben Tag.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: 'https://vannails-hamburg.de/',
  ogImage: '/images/1.jpg',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://vannails-hamburg.de/' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@100..900&family=EB+Garamond:wght@100..900&display=swap' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap' },
  ],
})

useStructuredData()
</script>

<template>
  <div class="bg-[#fff8f5] text-[#1f1b18] font-['DM_Sans'] selection:bg-[#c9928a] selection:text-[#522c26]">
    <SiteHeader />
    <main class="pt-20">
      <SectionsHero />
      <SectionsServices />
      <SectionsPricing />
      <SectionsGallery />
      <SectionsBooking />
      <SectionsComparison />
      <SectionsAbout />
      <SectionsLocation />
      <SectionsReviews />
    </main>
    <SiteFooter />
  </div>
</template>
