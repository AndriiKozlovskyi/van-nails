<script setup lang="ts">
import { site } from '~/data/site'

const trustItems = [
  { icon: 'event_available', label: 'Termine oft am selben Tag' },
  { icon: 'clean_hands', label: 'Sterilisierte Instrumente' },
  { icon: 'location_on', label: 'Osterstraße 31, Eimsbüttel' },
]
</script>

<template>
  <section id="start" class="relative overflow-hidden py-16 md:py-14 lg:py-16 px-5">
    <div class="max-w-[1200px] mx-auto grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)] gap-12 items-center">
      <div class="z-10">
        <span class="bg-[#c9928a]/20 text-[#80524c] px-3 py-1 rounded-full text-[14px] leading-[20px] tracking-[0.1em] font-semibold mb-6 inline-block">
          {{ site.tagline }}
        </span>
        <h1 class="font-['EB_Garamond'] text-[32px] md:text-[48px] lg:text-[56px] leading-[40px] md:leading-[56px] lg:leading-[62px] tracking-[-0.02em] font-medium text-[#1f1b18] mb-6">
          Schönheit bis in die <br /><span class="text-[#80524c] italic">Fingerspitzen.</span>
        </h1>
        <p class="text-[18px] leading-[28px] text-[#514442] mb-10 max-w-lg">
          Du suchst ein Nagelstudio in Hamburg, das sauber arbeitet, pünktlich anfängt und auch kurzfristig einen Termin hat. Vãn Nails in Eimsbüttel bietet genau das — ohne lange Wartezeiten, ohne unklare Preise.
        </p>
        <WhatsAppLink class="btn-primary">Termin per WhatsApp</WhatsAppLink>
        <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[14px] leading-[20px] text-[#514442]">
          <li v-for="item in trustItems" :key="item.label" class="flex items-center gap-2">
            <MsIcon class="ms-thin text-[#80524c] !text-[20px]">{{ item.icon }}</MsIcon>
            {{ item.label }}
          </li>
        </ul>
      </div>
      <div class="relative hero-media mx-auto md:mx-0 md:justify-self-end md:mr-4">
        <div class="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
          <!-- TODO: hero source image is 576×768 – provide ≥ 1200×1500 (4:5) for sharp display on retina screens -->
          <NuxtImg
            src="/images/nail2-1774411209019-jcrd4o.webp"
            width="440"
            height="550"
            sizes="sm:100vw md:440px"
            loading="eager"
            fetchpriority="high"
            :preload="{ fetchPriority: 'high' }"
            alt="Professionelle Maniküre mit eleganten mandelförmigen Nägeln in zartem Rosaton – Vãn Nails Hamburg Eimsbüttel"
            class="w-full h-full object-cover"
          />
        </div>
        <div class="absolute -bottom-8 -left-12 w-48 h-48 lg:w-56 lg:h-56 rounded-xl overflow-hidden border-8 border-[#fff8f5] shadow-xl -rotate-3 hidden md:block">
          <NuxtImg
            src="/images/unnamed.jpg"
            width="224"
            height="224"
            sizes="md:224px"
            alt="Gepflegte Hände mit pinkem Nagellack"
            class="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
</template>
