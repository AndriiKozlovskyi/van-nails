<script setup lang="ts">
import { gallery } from '~/data/gallery'
import { site } from '~/data/site'

// One row for up to 4 photos; 3 columns once there are more.
const layout = computed(() => {
  const n = gallery.length
  if (n <= 2) return { grid: 'grid-cols-2', width: 'max-w-[800px]' }
  if (n === 3) return { grid: 'grid-cols-2 md:grid-cols-3', width: 'max-w-[1200px]' }
  if (n === 4) return { grid: 'grid-cols-2 md:grid-cols-4', width: 'max-w-[1200px]' }
  return { grid: 'grid-cols-2 md:grid-cols-3', width: 'max-w-[1200px]' }
})
</script>

<template>
  <section class="py-16 md:py-[112px] bg-[#fbf2ed] px-5 scroll-mt-20" id="galerie">
    <div class="max-w-[1200px] mx-auto">
      <SectionHeading eyebrow="Galerie" title="Unsere Arbeiten" class="mb-12" />
      <!-- TODO: replace with real work photos from the studio (square, min. 800×800 px) – see data/gallery.ts -->
      <ul :class="['grid gap-4 md:gap-6 mx-auto', layout.grid, layout.width]">
        <li v-for="item in gallery" :key="item.src" class="aspect-square rounded-xl overflow-hidden bg-[#f2e1dc]">
          <NuxtImg
            :src="item.src"
            width="388"
            height="388"
            sizes="sm:50vw md:388px"
            fit="cover"
            loading="lazy"
            :alt="item.alt"
            class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </li>
      </ul>
      <div class="text-center mt-10">
        <a
          :href="site.instagramUrl"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-2 text-[16px] font-semibold text-[#80524c] hover:text-[#1f1b18] transition-colors"
        >
          Mehr auf Instagram <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  </section>
</template>
