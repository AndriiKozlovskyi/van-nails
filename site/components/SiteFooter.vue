<script setup lang="ts">
import { site, whatsappLink, goHome } from '~/data/site'

const year = new Date().getFullYear()

const studioLinks = [
  { label: 'Start', href: '/' },
  { label: 'Leistungen', href: '#services' },
  { label: 'Preise', href: '#pricing' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Über uns', href: '#about' },
]
// Impressum/Datenschutz intentionally unchanged (legal pages out of scope).
const legalLinks = [
  { label: 'Impressum', href: '#' },
  { label: 'Datenschutz', href: '#' },
  { label: 'Kontakt', href: '#location' },
]
const linkClass = 'text-[16px] leading-[24px] text-[#514442] hover:text-[#80524c] transition-colors hover:underline decoration-[#c9928a] underline-offset-4'
</script>

<template>
  <footer class="bg-[#fbf2ed] w-full py-16 md:py-[96px] border-t border-[#ecdcd6]">
    <div class="max-w-[1200px] mx-auto px-5 flex flex-col md:flex-row justify-between items-start gap-12">
      <div class="max-w-xs">
        <span class="font-['EB_Garamond'] text-[24px] leading-[32px] font-medium text-[#80524c] block mb-4">{{ site.name }}</span>
        <p class="text-[16px] leading-[24px] text-[#514442] mb-6">
          Dein Terminstudio für professionelle Nagelpflege im Herzen von Eimsbüttel.
        </p>
        <div class="flex gap-4 items-center">
          <a
            class="text-[#80524c] hover:text-[#1f1b18] transition-colors flex"
            :href="site.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Standort in Google Maps öffnen"
          >
            <MsIcon>location_on</MsIcon>
          </a>
          <a
            class="text-[#80524c] hover:text-[#1f1b18] transition-colors flex"
            :href="site.instagramUrl"
            target="_blank"
            rel="noopener"
            aria-label="Vãn Nails auf Instagram"
          >
            <InstagramIcon />
          </a>
        </div>
      </div>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16">
        <div>
          <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold text-[#80524c] mb-4 uppercase">Studio</h4>
          <ul class="space-y-2">
            <li v-for="link in studioLinks" :key="link.href"><a :href="link.href" :class="linkClass" @click="link.href === '/' ? goHome($event) : undefined">{{ link.label }}</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold text-[#80524c] mb-4 uppercase">Rechtliches</h4>
          <ul class="space-y-2">
            <li v-for="link in legalLinks" :key="link.label"><a :href="link.href" :class="linkClass">{{ link.label }}</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-[14px] leading-[20px] tracking-[0.1em] font-semibold text-[#80524c] mb-4 uppercase">Kontakt</h4>
          <p class="mb-2 md:whitespace-nowrap">
            <a :href="whatsappLink" target="_blank" rel="noopener noreferrer" :class="linkClass">WhatsApp: {{ site.whatsappDisplay }}</a>
          </p>
          <p class="md:whitespace-nowrap">
            <a :href="site.instagramUrl" target="_blank" rel="noopener" :class="linkClass">Instagram: {{ site.instagramHandle }}</a>
          </p>
        </div>
      </div>
    </div>
    <div class="max-w-[1200px] mx-auto px-5 mt-16 pt-8 border-t border-[#d6c2bf] text-center md:text-left">
      <span class="text-[14px] leading-[20px] tracking-[0.05em] text-[#514442]">© {{ year }} Vãn Nails Hamburg. Alle Rechte vorbehalten.</span>
    </div>
  </footer>
</template>
